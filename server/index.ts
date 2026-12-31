import 'dotenv/config';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { rateLimit } from 'express-rate-limit';
import { ZodError } from 'zod';
import { getDb, isDbConfigured } from './db.js';
import { postInclude, serializePost } from './posts.js';
import { publicRouter } from './routes/public.js';
import { adminRouter } from './routes/admin.js';
import {
  SERVICES,
  breadcrumbJsonLd,
  clinicJsonLd,
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  findDistDir,
  faqJsonLd,
  injectSeo,
  readShell,
  renderMarkdown,
  type SeoMeta,
} from './seo.js';
import { CLINIC_NAME, SITE_URL, asyncHandler, escapeHtml } from './utils.js';

/**
 * Faizi Pets backend — Express API + production SPA/SEO server.
 *
 * Ports: production hosts inject PORT (default 3000 there). For local dev
 * the API defaults to 3001 so Vite (5173) can proxy /api to it without
 * clashing with `vite preview`. Set PORT explicitly to override either.
 */

const app = express();
const isProduction = process.env.NODE_ENV === 'production';

app.disable('x-powered-by');
app.set('trust proxy', 1);

// ---------------------------------------------------------------------------
// Security headers. CSP is permissive enough for the SPA: Google Fonts,
// Google Maps embeds, Cloudinary (images + direct upload), WhatsApp links.
// ---------------------------------------------------------------------------
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'data:', 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
        mediaSrc: ["'self'", 'data:', 'blob:', 'https:'],
        connectSrc: ["'self'", 'https:'],
        frameSrc: ["'self'", 'https://www.google.com', 'https://maps.google.com'],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'", 'https://wa.me'],
        frameAncestors: ["'self'"],
      },
    },
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  }),
);

// Same-origin in production; explicit allowlist for local dev / previews.
const corsAllowlist = new Set(
  [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'https://www.faizipets.com',
    'https://faizipets.com',
    ...(process.env.CORS_ORIGIN?.split(',').map((s) => s.trim()).filter(Boolean) ?? []),
  ],
);
app.use(
  cors({
    credentials: true,
    origin(origin, callback) {
      if (!origin || corsAllowlist.has(origin)) callback(null, true);
      else callback(null, false);
    },
  }),
);

app.use(cookieParser());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));

// Gentle global API rate limit (stricter limits on login/appointments).
app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 600,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests. Please try again shortly.' },
  }),
);

// ---------------------------------------------------------------------------
// API
// ---------------------------------------------------------------------------
app.use('/api', publicRouter);
app.use('/api/admin', adminRouter);
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API route not found.' });
});

// ---------------------------------------------------------------------------
// robots.txt / sitemap.xml (before static so dynamic versions win over
// any copies Vite copied from public/ into dist/)
// ---------------------------------------------------------------------------
app.get('/llms.txt', (_req, res) => {
  res.type('text/plain').set('Cache-Control', 'public, max-age=86400').send(buildLlmsTxt());
});

app.get('/robots.txt', (_req, res) => {
  res.type('text/plain').send(buildRobotsTxt());
});

app.get(
  '/sitemap.xml',
  asyncHandler(async (_req, res) => {
    res.type('application/xml').set('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400').send(await buildSitemapXml());
  }),
);

// ---------------------------------------------------------------------------
// SEO-injected SPA pages
// ---------------------------------------------------------------------------

function sendInjected(res: Response, meta: SeoMeta, status = 200): boolean {
  const shell = readShell();
  if (!shell) return false;
  res.status(status).type('html').send(injectSeo(shell, meta));
  return true;
}

function devHint(res: Response): void {
  res.status(404).json({
    error:
      'Frontend build not found (dist/index.html). In development, run the Vite dev server ' +
      '(npm run dev) — this process serves the API only until `npm run build` has run.',
  });
}

const BLOG_TITLE = `Pet Care Blog — Vet Advice from Bahria Town Rawalpindi | ${CLINIC_NAME}`;
const BLOG_DESCRIPTION =
  'Pet health guides, vaccination advice, nutrition and grooming tips from the veterinary team at Faizi Pets Health Clinic, a 24/7 vet clinic in Bahria Town Phase 8, Rawalpindi.';

// Static public routes: server-side meta mirrors the React usePageMeta
// values so crawlers/link previews see the right title per page.
const STATIC_META: Record<string, { title: string; description: string; heading: string }> = {
  '/': {
    title: '24/7 Vet in Bahria Town Rawalpindi | Faizi Pets Health Clinic',
    description:
      'Faizi Pets Health Clinic is a 24/7 vet clinic in Bahria Safari Valley, Phase 8 Bahria Town, Rawalpindi — emergency care, cold-chain vaccination, grooming, boarding and home & farm visits. Call 0339-7111786.',
    heading: '24/7 Vet in Bahria Town Rawalpindi',
  },
  '/about': {
    title: `About Our Vet Clinic in Bahria Town Rawalpindi | ${CLINIC_NAME}`,
    description:
      'Meet Dr. Kalimullah Khan and Dr. Zabaat Faizi at Faizi Pets Health Clinic, a 24/7 vet clinic in Bahria Town Phase 8, Rawalpindi for dogs, cats, birds, rabbits and exotic pets.',
    heading: 'About Faizi Pets Health Clinic',
  },
  '/gallery': {
    title: `Clinic Gallery — Vet Clinic in Bahria Town Rawalpindi | ${CLINIC_NAME}`,
    description:
      'Take a photo tour of Faizi Pets Health Clinic, our 24/7 pet clinic in Bahria Safari Valley, Phase 8 Bahria Town, Rawalpindi.',
    heading: 'Inside Faizi Pets Health Clinic',
  },
  '/book-appointment': {
    title: `Book a Vet Appointment in Bahria Town Rawalpindi | ${CLINIC_NAME}`,
    description:
      'Book a veterinary appointment at Faizi Pets Health Clinic in Bahria Town Phase 8, Rawalpindi. Open 24/7 for routine and emergency pet care — confirm on WhatsApp 0339-7111786.',
    heading: 'Book a Veterinary Appointment',
  },
  '/pricing': {
    title: `Vet Pricing in Bahria Town Rawalpindi | ${CLINIC_NAME}`,
    description:
      'Honest vet pricing at Faizi Pets Health Clinic, Bahria Town Phase 8, Rawalpindi: cost explained and approved before treatment, exact quote after examination. WhatsApp a pet photo or video for an estimate: 0339-7111786.',
    heading: 'Honest Vet Pricing, Explained First',
  },
  '/emergency': {
    title: `24/7 Emergency Vet in Bahria Town Rawalpindi | ${CLINIC_NAME}`,
    description:
      'Pet emergency at night in Bahria Town, Rawalpindi? Faizi Pets Health Clinic is open 24/7 in Phase 8 — call or WhatsApp 0339-7111786 and come straight in.',
    heading: '24/7 Emergency Veterinary Care',
  },
  '/microbiology': {
    title: `Veterinary Microbiology & Diagnostics in Rawalpindi | ${CLINIC_NAME}`,
    description:
      'PhD Microbiology-led diagnostics at Faizi Pets Health Clinic, Bahria Town Phase 8, Rawalpindi: pathogen identification, drug-resistance awareness, parasitic resistance and weight-calibrated deworming.',
    heading: 'Microbiology Expertise at Faizi Pets',
  },
  '/faq': {
    title: `Pet Care FAQs — 24/7 Vet in Bahria Town Rawalpindi | ${CLINIC_NAME}`,
    description:
      'Straight answers from Faizi Pets Health Clinic: emergency hours, vaccination, deworming, boarding with daily WhatsApp photo updates, pricing and booking in Bahria Town Phase 8, Rawalpindi.',
    heading: 'Frequently Asked Questions',
  },
  '/doctors': {
    title: `Our Doctors — Vets in Bahria Town Rawalpindi | ${CLINIC_NAME}`,
    description:
      'Meet Dr. Kalimullah Khan (DVM, M.Phil Physiology, PhD in Microbiology) and Dr. Zabaat Faizi (DVM, MPhil Animal Nutrition) at Faizi Pets Health Clinic, Bahria Town Phase 8, Rawalpindi — open 24/7.',
    heading: 'Director of Faizi Pets',
  },
  '/contact': {
    title: `Contact Our 24/7 Vet Clinic in Bahria Town Rawalpindi | ${CLINIC_NAME}`,
    description:
      'Visit Faizi Pets Health Clinic at PLOT012-F1-A01, Service Road 2, Main Rafi Commercial, Phase 8 Bahria Town, Rawalpindi 46300. Call or WhatsApp +92 339 7111786 — open 24/7.',
    heading: 'Contact & Location',
  },
};

app.get(
  '/blog',
  asyncHandler(async (_req, res) => {
    let listHtml = '<p>New articles are coming soon.</p>';
    const db = await getDb();
    if (db) {
      try {
        const posts = await db.post.findMany({
          where: { status: 'PUBLISHED' },
          select: { title: true, slug: true, excerpt: true },
          orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
          take: 20,
        });
        if (posts.length) {
          listHtml =
            '<ul>' +
            posts
              .map(
                (p: { title: string; slug: string; excerpt: string | null }) =>
                  `<li><a href="/blog/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a>` +
                  (p.excerpt ? `<p>${escapeHtml(p.excerpt)}</p>` : '') +
                  '</li>',
              )
              .join('') +
            '</ul>';
        }
      } catch (err) {
        console.error('[seo] /blog query failed:', err);
      }
    }
    const sent = sendInjected(res, {
      title: BLOG_TITLE,
      description: BLOG_DESCRIPTION,
      canonicalPath: '/blog',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: `${CLINIC_NAME} Blog`,
          url: `${SITE_URL}/blog`,
          publisher: { '@type': 'Organization', name: CLINIC_NAME, url: SITE_URL },
        },
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]),
      ],
      bodyHtml: `<main><h1>Pet Care Blog</h1><p>${escapeHtml(BLOG_DESCRIPTION)}</p>${listHtml}</main>`,
    });
    if (!sent) devHint(res);
  }),
);

app.get(
  '/blog/category/:slug',
  asyncHandler(async (req, res) => {
    const slug = req.params.slug;
    const db = await getDb();
    let category: { name: string; slug: string; description: string | null } | null = null;
    let listHtml = '';
    let notFound = false;

    if (db) {
      try {
        category = await db.category.findUnique({
          where: { slug },
          select: { name: true, slug: true, description: true },
        });
        if (!category) {
          notFound = true;
        } else {
          const posts = await db.post.findMany({
            where: { status: 'PUBLISHED', category: { slug } },
            select: { title: true, slug: true, excerpt: true },
            orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
            take: 20,
          });
          listHtml = posts.length
            ? '<ul>' +
              posts
                .map(
                  (p: { title: string; slug: string; excerpt: string | null }) =>
                    `<li><a href="/blog/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a>` +
                    (p.excerpt ? `<p>${escapeHtml(p.excerpt)}</p>` : '') +
                    '</li>',
                )
                .join('') +
              '</ul>'
            : '<p>No articles in this category yet.</p>';
        }
      } catch (err) {
        console.error('[seo] /blog/category query failed:', err);
      }
    }

    const name = category?.name ?? slug.replace(/-/g, ' ');
    const description =
      category?.description ||
      `${name} articles and pet care guidance from ${CLINIC_NAME}, Bahria Town Rawalpindi.`;
    const sent = sendInjected(
      res,
      {
        title: `${name} | ${CLINIC_NAME} Blog`,
        description,
        canonicalPath: `/blog/category/${slug}`,
        ogType: 'website',
        noindex: notFound,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: `${name} — ${CLINIC_NAME} Blog`,
            url: `${SITE_URL}/blog/category/${slug}`,
          },
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name, path: `/blog/category/${slug}` },
          ]),
        ],
        bodyHtml: `<main><h1>${escapeHtml(name)}</h1><p>${escapeHtml(description)}</p>${listHtml}</main>`,
      },
      notFound ? 404 : 200,
    );
    if (!sent) devHint(res);
  }),
);

app.get(
  '/blog/:slug',
  asyncHandler(async (req, res) => {
    const slug = req.params.slug;
    const db = await getDb();
    let post: ReturnType<typeof serializePost> | null = null;
    let notFound = false;

    if (db) {
      try {
        const found = await db.post.findFirst({
          where: { slug, status: 'PUBLISHED' },
          include: postInclude,
        });
        if (!found) notFound = true;
        else post = serializePost(found);
      } catch (err) {
        console.error('[seo] /blog/:slug query failed:', err);
      }
    }

    if (!post) {
      const sent = sendInjected(
        res,
        {
          title: BLOG_TITLE,
          description: BLOG_DESCRIPTION,
          canonicalPath: `/blog/${slug}`,
          noindex: notFound,
          bodyHtml: `<main><h1>Pet Care Blog</h1><p>${escapeHtml(BLOG_DESCRIPTION)}</p></main>`,
        },
        notFound ? 404 : 200,
      );
      if (!sent) devHint(res);
      return;
    }

    const description =
      post.seoDescription || post.excerpt || BLOG_DESCRIPTION;
    const sent = sendInjected(res, {
      title: post.seoTitle || `${post.title} | ${CLINIC_NAME}`,
      description,
      canonicalPath: `/blog/${post.slug}`,
      canonicalUrl: post.canonicalUrl,
      ogType: 'article',
      image: post.featuredImage,
      imageAlt: post.featuredImageAlt || post.title,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description,
          ...(post.featuredImage ? { image: post.featuredImage } : {}),
          datePublished: post.publishedAt ?? post.createdAt,
          dateModified: post.updatedAt,
          author: { '@type': 'Person', name: post.author?.name ?? CLINIC_NAME },
          publisher: {
            '@type': 'Organization',
            name: CLINIC_NAME,
            logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.webp` },
          },
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
        },
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          ...(post.category
            ? [{ name: post.category.name, path: `/blog/category/${post.category.slug}` }]
            : []),
          { name: post.title, path: `/blog/${post.slug}` },
        ]),
      ],
      bodyHtml:
        `<main><article><h1>${escapeHtml(post.title)}</h1>` +
        (post.featuredImage
          ? `<img src="${escapeHtml(post.featuredImage)}" alt="${escapeHtml(post.featuredImageAlt || post.title)}" />`
          : '') +
        renderMarkdown(post.content) +
        '</article></main>',
    });
    if (!sent) devHint(res);
  }),
);

app.get('/services/:slug', (req, res) => {
  const service = SERVICES.find((s) => s.id === req.params.slug);
  if (!service) {
    const sent = sendInjected(
      res,
      {
        title: `Veterinary Services | ${CLINIC_NAME}`,
        description:
          'Veterinary services at Faizi Pets Health Clinic, Bahria Town Phase 8 Rawalpindi.',
        canonicalPath: `/services/${req.params.slug}`,
        noindex: true,
        bodyHtml: `<main><h1>Veterinary Services</h1></main>`,
      },
      404,
    );
    if (!sent) devHint(res);
    return;
  }
  const sent = sendInjected(res, {
    title: service.seoTitle,
    description: service.seoDescription,
    canonicalPath: `/services/${service.id}`,
    ogType: 'website',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.title,
        description: service.seoDescription,
        url: `${SITE_URL}/services/${service.id}`,
        provider: clinicJsonLd(),
        areaServed: [
          { '@type': 'Place', name: 'Bahria Town Rawalpindi' },
          { '@type': 'City', name: 'Rawalpindi' },
          { '@type': 'City', name: 'Islamabad' },
        ],
      },
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/#services' },
        { name: service.title, path: `/services/${service.id}` },
      ]),
    ],
    bodyHtml:
      `<main><h1>${escapeHtml(service.title)}</h1>` +
      `<p>${escapeHtml(service.shortDesc)}</p>` +
      `<p>${escapeHtml(service.fullDesc)}</p>` +
      '<ul>' +
      service.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('') +
      '</ul></main>',
  });
  if (!sent) devHint(res);
});

// ---------------------------------------------------------------------------
// Static assets + SPA fallback
// ---------------------------------------------------------------------------

const distDir = findDistDir();
if (distDir) {
  app.use(
    express.static(distDir, {
      index: false,
      setHeaders(res, filePath) {
        // Only Vite's hashed build assets are immutable; public/ files
        // (logo.webp, images/webp/…, …) keep stable names and must revalidate.
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else if (/\.(png|jpe?g|webp|svg|ico|woff2?)$/i.test(filePath)) {
          res.setHeader('Cache-Control', 'public, max-age=86400');
        }
      },
    }),
  );
}

app.get('*', (req, res) => {
  const shell = readShell();
  if (!shell) {
    devHint(res);
    return;
  }
  // Admin and any unknown deep links: serve the SPA shell; admin is noindex.
  if (req.path === '/admin' || req.path.startsWith('/admin/')) {
    res
      .type('html')
      .send(
        injectSeo(shell, {
          title: `Admin | ${CLINIC_NAME}`,
          description: 'Faizi Pets admin dashboard.',
          canonicalPath: '/admin',
          noindex: true,
        }),
      );
    return;
  }
  const staticMeta = STATIC_META[req.path];
  if (staticMeta) {
    // Homepage keeps the shell's rich crawler fallback body; other static
    // pages get a concise branded fallback plus correct meta/schema.
    const isHome = req.path === '/';
    res.type('html').send(
      injectSeo(shell, {
        title: staticMeta.title,
        description: staticMeta.description,
        canonicalPath: req.path,
        faq: req.path === '/about' || req.path === '/faq',
        ...(req.path === '/about' || req.path === '/faq' ? { jsonLd: [faqJsonLd()] } : {}),
        ...(isHome
          ? {}
          : {
              bodyHtml:
                `<main><h1>${escapeHtml(staticMeta.heading)}</h1>` +
                `<p>${escapeHtml(staticMeta.description)}</p>` +
                '<p>Faizi Pets Health Clinic, PLOT012-F1-A01, Service Road 2, Main Rafi Commercial, Phase 8 Bahria Town, Rawalpindi 46300 — open 24/7. ' +
                'Call <a href="tel:+923397111786">0339-7111786</a> or message us on ' +
                '<a href="https://wa.me/923397111786">WhatsApp</a>.</p>' +
                '<nav><a href="/">Home</a> · <a href="/about">About</a> · <a href="/gallery">Gallery</a> · ' +
                '<a href="/blog">Pet care blog</a> · <a href="/book-appointment">Book appointment</a> · ' +
                '<a href="/contact">Contact</a></nav></main>',
            }),
      }),
    );
    return;
  }
  // Real 404 for unknown routes (was soft-404 serving homepage shell).
  res.status(404).type('html').send(
    injectSeo(shell, {
      title: `Page Not Found | ${CLINIC_NAME}`,
      description: 'The page you are looking for could not be found at Faizi Pets Health Clinic, Bahria Town Phase 8, Rawalpindi. Open 24/7 — call 0339-7111786.',
      canonicalPath: req.path,
      noindex: true,
      bodyHtml: '<main><h1>Page Not Found</h1><p>This page could not be found. <a href="/">Go to homepage</a> or call <a href="tel:+923397111786">0339-7111786</a>.</p></main>',
    }),
  );
});

// ---------------------------------------------------------------------------
// Error handling
// ---------------------------------------------------------------------------

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ZodError) {
    res.status(400).json({
      error: err.issues[0]?.message ?? 'Invalid request.',
      issues: err.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
    });
    return;
  }
  const code = (err as { code?: string })?.code;
  if (code === 'P2002') {
    res.status(409).json({ error: 'That value is already in use (duplicate slug or email).' });
    return;
  }
  if (code === 'P2025') {
    res.status(404).json({ error: 'Record not found.' });
    return;
  }
  if (code === 'P2003') {
    res.status(400).json({ error: 'A referenced record does not exist.' });
    return;
  }
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ error: 'Invalid JSON in request body.' });
    return;
  }
  console.error('[server] unhandled error:', err);
  res.status(500).json({ error: 'Something went wrong on the server. Please try again.' });
});

// ---------------------------------------------------------------------------
// Listen (skipped when imported by tests with NODE_ENV=test)
// ---------------------------------------------------------------------------

export { app };

if (process.env.NODE_ENV !== 'test' && !process.env.VERCEL) {
  const port = Number(process.env.PORT) || (isProduction ? 3000 : 3001);
  app.listen(port, () => {
    console.log(
      `[server] Faizi Pets API listening on http://localhost:${port} ` +
        `(db: ${isDbConfigured() ? 'configured' : 'not-configured'}, ` +
        `frontend: ${distDir ? path.relative(process.cwd(), distDir) || 'dist' : 'not built'})`,
    );
  });
}
