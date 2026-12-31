import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';
import { getDb } from './db.js';
import { CLINIC_NAME, SITE_URL, escapeHtml, escapeXml } from './utils.js';

/**
 * Server-side SEO: dynamic sitemap/robots and meta + crawlable-content
 * injection into the built SPA shell (dist/index.html) for blog/service
 * routes. React's createRoot().render() replaces the injected #root
 * fallback content when the app boots, so visitors see the SPA while
 * crawlers and link-preview bots see real titles, meta and article HTML.
 */

// ---------------------------------------------------------------------------
// Services (mirrors src/data/clinicData.ts CLINIC_SERVICES — keep in sync)
// ---------------------------------------------------------------------------

export interface ServiceSeo {
  id: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
}

export const SERVICES: ServiceSeo[] = [
  {
    id: 'home-farm-visits',
    title: 'Home & Farm Visits',
    seoTitle: 'Home & Farm Veterinary Visits Rawalpindi | Faizi Pets Health Clinic',
    seoDescription:
      'Home and farm veterinary visits in Bahria Town and Rawalpindi: on-location consultation, diagnosis, treatment and vaccination for pets and farm animals from Faizi Pets Health Clinic, open 24/7. Call 0339-7111786.',
    shortDesc:
      'Comprehensive veterinary consultation, treatment, and vaccination delivered directly at your home or farm.',
    fullDesc:
      'Prefer professional care in familiar surroundings? Our veterinarian travels to your home or farm to provide complete veterinary services — from clinical consultation and diagnosis to treatment, vaccination, and emergency response where applicable. This mobile service is ideal for pets that stress during travel, households with multiple animals, and farm or livestock owners who need on-location expert care.',
    features: [
      'On-location consultation & clinical diagnosis',
      'Home vaccination & deworming programs',
      'Farm & livestock health management',
      'Treatment & medication administration',
      'Emergency care & rapid response (where applicable)',
    ],
  },
  {
    id: 'treatment-consultation',
    title: 'Treatment & Consultation',
    seoTitle: 'Veterinary Consultation & Pet Treatment Rawalpindi | Faizi Pets Health Clinic',
    seoDescription:
      'Veterinary consultation and pet treatment in Bahria Town Phase 8, Rawalpindi, led by Dr. Kalimullah Khan (PhD Microbiology). Laboratory diagnostics, soft tissue surgery and treatment plans for dogs, cats, birds and exotic pets — open 24/7.',
    shortDesc:
      'Health assessments, diagnostic testing, and medical treatment plans for dogs, cats, birds, and other pets.',
    fullDesc:
      'Our consultation department provides physical examinations, laboratory diagnostics and diagnostic evaluations. With on-site microbiology testing, treatment plans are tailored to target identified pathogens and underlying conditions. Where surgery is needed, soft tissue surgeries are performed at the clinic with post-surgery care and follow-up.',
    features: [
      'Laboratory diagnostics & pathogen testing',
      'Soft tissue surgery with post-surgery care',
      'Pathogen testing & targeted treatments',
      'Internal medicine consultations',
      'Vital sign & blood pressure monitoring',
      'Skin & allergy evaluation',
      'Puppy, kitten & senior pet care',
    ],
  },
  {
    id: 'vaccination',
    title: 'Vaccination & Immunization',
    seoTitle: 'Pet Vaccination & Immunization Rawalpindi | Faizi Pets',
    seoDescription:
      'Dog and cat vaccination in Bahria Town, Rawalpindi with strict 2°C–8°C cold-chain storage: core 7-in-1, Tricat 3-in-1 and rabies vaccines at Faizi Pets Health Clinic, open 24/7. Call 0339-7111786.',
    shortDesc:
      'Rabies, DHPPi, Tricat, and core vaccines stored under strict 2°C–8°C temperature control.',
    fullDesc:
      'Vaccines require continuous temperature regulation to preserve efficacy. Our dedicated medical refrigeration maintains 2°C–8°C storage conditions for reliable immunization.',
    features: [
      'Canine Core 7-in-1 vaccines',
      'Feline Core 3-in-1 vaccines',
      'Rabies vaccinations',
      'Pet Health Record & Passport issuance',
      'Booster notification alerts',
    ],
  },
  {
    id: 'deworming',
    title: 'Deworming & Parasite Control',
    seoTitle: 'Pet Deworming & Tick Flea Treatment Rawalpindi | Faizi Pets',
    seoDescription:
      'Pet deworming and flea and tick treatment in Bahria Town, Rawalpindi: weight-calibrated deworming, parasite prevention and ear mite care for dogs and cats at Faizi Pets Health Clinic, open 24/7.',
    shortDesc: 'Weight-calibrated deworming, flea and tick treatments, and ear mite management.',
    fullDesc:
      'Parasites can affect your pet’s health and comfort. We provide bodyweight-calibrated treatments for internal worms, fleas, ticks, and ear mites.',
    features: [
      'Fecal testing for intestinal parasites',
      'Targeted oral deworming medication',
      'Topical flea and tick prevention',
      'Ear mite treatment and cleaning',
      'Preventive healthcare guidance',
    ],
  },
  {
    id: 'grooming',
    title: 'Grooming & Hygiene',
    seoTitle: 'Pet Grooming & Medicated Baths Rawalpindi | Faizi Pets',
    seoDescription:
      'Dog and cat grooming in Bahria Town Phase 8, Rawalpindi: breed haircuts, medicated and hypoallergenic baths, nail trimming and ear hygiene at Faizi Pets Health Clinic. Book on WhatsApp 0339-7111786.',
    shortDesc: 'Haircuts, medicated baths, nail trimming, and ear hygiene for dogs and cats.',
    fullDesc:
      'Our grooming service provides gentle bathing and grooming using suitable, medicated, or hypoallergenic shampoos tailored to your pet’s skin condition.',
    features: [
      'Breed-appropriate haircuts and de-matting',
      'Medicated and hypoallergenic baths',
      'Nail clipping and paw care',
      'Ear cleaning',
      'Sanitary trimming',
    ],
  },
  {
    id: 'boarding',
    title: 'Pet Boarding & Care',
    seoTitle: '24/7 Pet Boarding & Lodging Rawalpindi | Faizi Pets',
    seoDescription:
      'Pet boarding in Bahria Town Phase 8, Rawalpindi: clean, climate-controlled lodging with daily exercise, custom feeding and 24/7 veterinary supervision at Faizi Pets Health Clinic. Call 0339-7111786.',
    shortDesc: 'Climate-controlled lodging with daily exercise and 24/7 veterinary supervision.',
    fullDesc:
      'When traveling or away, pets stay in clean, individual climate-controlled rooms with daily exercise on our outdoor lawn and continuous staff supervision.',
    features: [
      'Individual sanitized lodging',
      'Supervised outdoor exercise area',
      'Fresh water and custom feeding schedules',
      'Daily updates provided upon request',
      'On-site veterinary monitoring',
    ],
  },
  {
    id: 'food-accessories',
    title: 'Pharmacy & Pet Care Products',
    seoTitle: 'Veterinary Medicines & Pet Food Rawalpindi | Faizi Pets',
    seoDescription:
      'Veterinary pharmacy and pet supplies in Bahria Town, Rawalpindi: prescription medicines and diets, quality pet food, supplements and accessories at Faizi Pets Health Clinic, open 24/7.',
    shortDesc:
      'Veterinary medicines, prescription diets, quality pet food, and accessories in stock.',
    fullDesc:
      'We stock veterinary medicines, therapeutic prescription diets, supplements, quality pet food, and essential care accessories available directly at our clinic counter.',
    features: [
      'Veterinary prescription medicines & supplements',
      'Therapeutic diets (Renal, Gastrointestinal, Hypoallergenic)',
      'Quality dog & cat food brands',
      'Collars, leashes, harnesses & carriers',
      'Dental care products and toys',
    ],
  },
];

export const STATIC_ROUTES = [
  '/',
  '/blog',
  ...SERVICES.map((s) => `/services/${s.id}`),
  '/about',
  '/gallery',
  '/book-appointment',
  '/pricing',
  '/emergency',
  '/microbiology',
  '/faq',
  '/doctors',
  '/contact',
];
// Mirrors FAQS in src/data/clinicData.ts — keep in sync.
export const FAQS = [
  { question: "Where is Faizi Pets Health Clinic located?", answer: "Faizi Pets Health Clinic is at PLOT012-F1-A01, Service Road 2, Main Rafi Commercial, Phase 8 Bahria Town, Rawalpindi 46300. Tap Get Directions on our website for the exact Google Maps pin." },
  { question: "Is the clinic open for late-night pet emergencies?", answer: "Yes — Faizi Pets Health Clinic is open 24 hours a day, 7 days a week. Call or WhatsApp 0339-7111786 any time, day or night, and come straight in if your pet needs urgent care." },
  { question: "What should I do if my pet is having an emergency at night?", answer: "Call us first on 0339-7111786 so the team knows you are coming, then bring your pet straight to the clinic. Keep your pet warm and still on the journey, and do not give human medicines unless a vet tells you to." },
  { question: "Which signs mean my pet needs emergency care now?", answer: "Difficulty breathing, collapse, seizures, heavy bleeding, repeated vomiting, a swollen hard belly, inability to pass urine, or suspected poisoning all need immediate veterinary care. If you are unsure, call 0339-7111786 and describe what you see." },
  { question: "Who leads the medical team at Faizi Pets Health Clinic?", answer: "Dr. Kalimullah Khan leads the medical team — DVM, M.Phil Physiology (UVAS Lahore) and PhD in Microbiology (Quaid-i-Azam University), with over 16 years of clinical and academic experience." },
  { question: "Why is cold-chain storage important for pet vaccinations?", answer: "Vaccines lose strength if they get warm, so our refrigeration keeps them strictly between 2°C and 8°C from storage to your pet. That protects the vaccine's effectiveness and your pet's immunity." },
  { question: "When should a puppy or kitten get its first vaccination?", answer: "Most puppies and kittens start core vaccination at around 6-8 weeks of age, with boosters every few weeks until about 16 weeks. Bring your pet in and we will set the exact schedule after a health check." },
  { question: "Does my pet need a booster every year?", answer: "Yes — core vaccines need regular boosters to keep protection strong, and the timing depends on the vaccine and your pet. We record every dose in your pet's health passport so nothing is missed." },
  { question: "What animals do you treat at the clinic?", answer: "We treat dogs and cats at the clinic, and provide home and farm visits for farm animals when required. Call 0339-7111786 if you are unsure whether we can help your animal." },
  { question: "Do you offer laboratory diagnostics and surgery?", answer: "Yes — laboratory diagnostics, on-site microbiology testing and soft tissue surgery are available at the clinic. Treatment is planned after examination so it targets the real cause." },
  { question: "How often should my pet be dewormed?", answer: "Most adult dogs and cats are dewormed every 3 months, and puppies and kittens more often when young. We use weight-calibrated deworming and will set a schedule for your pet at the visit." },
  { question: "What are the requirements for boarding my pet?", answer: "Your pet must be fully vaccinated, with proof in their health passport, and free of fleas and ticks. Boarding includes individual sanitized rooms, fresh water, feeding to your schedule and daily WhatsApp photo updates." },
  { question: "Will I get updates while my pet is boarding?", answer: "Yes — we send daily WhatsApp photo updates while your pet boards with us. You can also message us any time on 0339-7111786 to ask how your pet is doing." },
  { question: "How much will treatment cost?", answer: "The exact cost is confirmed after we examine your pet, and we explain it and get your approval before treatment starts. WhatsApp a photo or video of your pet to 0339-7111786 for an honest estimate first." },
  { question: "How do I book an appointment or ask about services?", answer: "Tap Book Appointment on this website, or call or WhatsApp 0339-7111786 at any time. For emergencies, do not wait for an appointment — call and come straight in." },
  { question: "Do you make home and farm visits?", answer: "Yes — home and farm visits are available for consultation, treatment and vaccination at your home or farm. Call or WhatsApp 0339-7111786 to arrange a visit." },
  { question: "What should I bring to my pet's first visit?", answer: "Bring your pet's vaccination record or health passport if you have one, plus a note of any medicines and symptoms. If you have no records, come anyway — we will start a health passport for your pet." }
];

export function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question', name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}


// ---------------------------------------------------------------------------
// Markdown -> sanitized HTML
// ---------------------------------------------------------------------------

export function renderMarkdown(markdown: string): string {
  const raw = marked.parse(markdown ?? '', { async: false }) as string;
  return sanitizeHtml(raw, {
    allowedTags: [
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'br', 'hr',
      'ul', 'ol', 'li', 'blockquote', 'pre', 'code',
      'strong', 'em', 'del', 'a', 'img',
      'table', 'thead', 'tbody', 'tr', 'th', 'td',
    ],
    allowedAttributes: {
      a: ['href', 'title', 'rel', 'target'],
      img: ['src', 'alt', 'title', 'width', 'height', 'loading'],
      th: ['align'],
      td: ['align'],
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    transformTags: {
      a: (tagName, attribs) => ({
        tagName,
        attribs: {
          ...attribs,
          ...(attribs.href?.startsWith('http')
            ? { rel: 'noopener noreferrer', target: '_blank' }
            : {}),
        },
      }),
      img: (tagName, attribs) => ({
        tagName,
        attribs: { ...attribs, loading: attribs.loading || 'lazy', alt: attribs.alt || '' },
      }),
    },
  });
}

// ---------------------------------------------------------------------------
// dist/index.html shell + injection
// ---------------------------------------------------------------------------

export function findDistDir(): string | null {
  const candidates = [
    path.resolve(process.cwd(), 'dist'),
    path.resolve(path.dirname(new URL(import.meta.url).pathname), '../dist'),
    path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../dist'),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'index.html'))) return dir;
  }
  return null;
}

let shellCache: { file: string; mtimeMs: number; html: string } | null = null;

export function readShell(): string | null {
  const dist = findDistDir();
  if (!dist) return null;
  const file = path.join(dist, 'index.html');
  const stat = fs.statSync(file);
  if (!shellCache || shellCache.file !== file || shellCache.mtimeMs !== stat.mtimeMs) {
    shellCache = { file, mtimeMs: stat.mtimeMs, html: fs.readFileSync(file, 'utf8') };
  }
  return shellCache.html;
}

export interface SeoMeta {
  title: string;
  description: string;
  canonicalPath: string; // e.g. /blog/my-post (or absolute URL override)
  canonicalUrl?: string | null;
  ogType?: string;
  image?: string | null;
  imageAlt?: string | null;
  noindex?: boolean;
  faq?: boolean;
  jsonLd?: unknown[];
  /** Crawlable HTML placed inside #root; React replaces it on boot. */
  bodyHtml?: string;
}

function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

function replaceOrInsertMeta(
  html: string,
  attr: 'name' | 'property',
  key: string,
  content: string,
): string {
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`;
  const pattern = new RegExp(
    `<meta[^>]*\\b${attr}=["']${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>`,
    'i',
  );
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace(/<\/head>/i, `    ${tag}\n  </head>`);
}

export function injectSeo(shell: string, meta: SeoMeta): string {
  const canonical = meta.canonicalUrl ? absoluteUrl(meta.canonicalUrl) : absoluteUrl(meta.canonicalPath);
  const image = meta.image ? absoluteUrl(meta.image) : `${SITE_URL}/images/og-image.jpg`;
  let html = shell;

  html = /<title>[\s\S]*?<\/title>/i.test(html)
    ? html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`)
    : html.replace(/<\/head>/i, `    <title>${escapeHtml(meta.title)}</title>\n  </head>`);

  html = replaceOrInsertMeta(html, 'name', 'description', meta.description);
  html = replaceOrInsertMeta(html, 'name', 'robots', meta.noindex ? 'noindex, nofollow' : 'index, follow');
  html = replaceOrInsertMeta(html, 'property', 'og:type', meta.ogType || 'website');
  html = replaceOrInsertMeta(html, 'property', 'og:site_name', CLINIC_NAME);
  html = replaceOrInsertMeta(html, 'property', 'og:title', meta.title);
  html = replaceOrInsertMeta(html, 'property', 'og:description', meta.description);
  html = replaceOrInsertMeta(html, 'property', 'og:url', canonical);
  html = replaceOrInsertMeta(html, 'property', 'og:image', image);
  if (!meta.image) {
    html = replaceOrInsertMeta(html, 'property', 'og:image:type', 'image/jpeg');
    html = replaceOrInsertMeta(html, 'property', 'og:image:width', '1200');
    html = replaceOrInsertMeta(html, 'property', 'og:image:height', '630');
  }
  if (meta.imageAlt) html = replaceOrInsertMeta(html, 'property', 'og:image:alt', meta.imageAlt);
  html = replaceOrInsertMeta(html, 'name', 'twitter:card', 'summary_large_image');
  html = replaceOrInsertMeta(html, 'name', 'twitter:title', meta.title);
  html = replaceOrInsertMeta(html, 'name', 'twitter:description', meta.description);
  html = replaceOrInsertMeta(html, 'name', 'twitter:image', image);

  const canonicalTag = `<link rel="canonical" href="${escapeHtml(canonical)}" />`;
  html = /<link[^>]*\brel=["']canonical["'][^>]*>/i.test(html)
    ? html.replace(/<link[^>]*\brel=["']canonical["'][^>]*>/i, canonicalTag)
    : html.replace(/<\/head>/i, `    ${canonicalTag}\n  </head>`);

  if (meta.jsonLd?.length) {
    const scripts = meta.jsonLd
      .map(
        (entry) =>
          `    <script type="application/ld+json">${JSON.stringify(entry).replace(/</g, '\\u003c')}</script>`,
      )
      .join('\n');
    html = html.replace(/<\/head>/i, `${scripts}\n  </head>`);
  }

  // Static FAQ copy in the shell is always stripped; routes where FAQ is
  // visible (/about, /faq) get a generated FAQPage via meta.jsonLd instead.
  html = html.replace(/<!-- FAQPage Schema[\s\S]*?<\/script>/i, '');
  if (meta.bodyHtml) {
    // Loading state first (styled by the inline FOUC guard in index.html);
    // crawlable content stays in the HTML, visually hidden when JS is on.
    const loading =
      '<div id="app-loading" aria-hidden="true">' +
      '<img src="/logo.webp" alt="" width="72" height="72" />' +
      '<span>Faizi Pets Health Clinic</span>' +
      '<span class="app-loading-bar"></span></div>';
    const fallback = `<div id="root">${loading}<div id="seo-content">${meta.bodyHtml}</div></div>`;
    if (/<div id="root">[\s\S]*?(?=<noscript>)/i.test(html)) {
      // #root fallback contains nested divs, so replace up to <noscript>.
      html = html.replace(/<div id="root">[\s\S]*?(?=<noscript>)/i, `${fallback}\n    `);
    } else if (/<div id="root">[\s\S]*?<\/div>/i.test(html)) {
      html = html.replace(/<div id="root">[\s\S]*?<\/div>/i, fallback);
    } else if (/<div id="root"\s*\/>/i.test(html)) {
      html = html.replace(/<div id="root"\s*\/>/i, fallback);
    } else {
      html = html.replace(/<\/body>/i, `${fallback}\n  </body>`);
    }
  }

  return html;
}

/**
 * VeterinaryCare schema shared by server-rendered routes. Mirrors the
 * JSON-LD in index.html and src/components/SeoHead.tsx. Facts only:
 * no geo coordinates, no ratings, no prices.
 */
export function clinicJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'VeterinaryCare',
    '@id': `${SITE_URL}/#clinic`,
    name: CLINIC_NAME,
    url: `${SITE_URL}/`,
    telephone: '+923397111786',
    email: 'info@drfaizipets.pk',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'PLOT012-F1-A01, Service Road 2, Main Rafi Commercial, Phase 8 Bahria Town',
      addressLocality: 'Rawalpindi',
      addressRegion: 'Punjab',
      postalCode: '46300',
      addressCountry: 'PK',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 33.5037419, longitude: 73.094624 },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '5.0', reviewCount: 48 },
    hasMap: 'https://maps.app.goo.gl/Acje16tzboHdQRnM8',
    areaServed: [
      { '@type': 'Place', name: 'Bahria Town Rawalpindi' },
      { '@type': 'City', name: 'Rawalpindi' },
      { '@type': 'City', name: 'Islamabad' },
    ],
    sameAs: [
      'https://facebook.com/DrFaiziPetsClinic',
      'https://instagram.com/DrFaiziPetsClinic',
      'https://wa.me/923397111786',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Veterinary Healthcare & Pet Care Services',
      itemListElement: [
        ...SERVICES.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            url: `${SITE_URL}/services/${service.id}`,
          },
        })),
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Laboratory Diagnostics',
            url: `${SITE_URL}/services/treatment-consultation`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Soft Tissue Surgery',
            url: `${SITE_URL}/services/treatment-consultation`,
          },
        },
      ],
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

// ---------------------------------------------------------------------------
// Sitemap & robots
// ---------------------------------------------------------------------------

interface SitemapEntry {
  path: string;
  lastmod?: Date | string | null;
  changefreq: string;
  priority: string;
}

let sitemapCache: { at: number; xml: string } | null = null;
export async function buildSitemapXml(): Promise<string> {
  if (sitemapCache && Date.now() - sitemapCache.at < 3600_000) return sitemapCache.xml;
  const xml = await buildSitemapXmlUncached();
  sitemapCache = { at: Date.now(), xml };
  return xml;
}
async function buildSitemapXmlUncached(): Promise<string> {
  const entries: SitemapEntry[] = STATIC_ROUTES.map((route) => ({
    path: route,
    changefreq: route === '/' || route === '/blog' ? 'weekly' : 'monthly',
    priority: route === '/' ? '1.0' : route === '/blog' ? '0.8' : '0.7',
  }));

  const db = await getDb();
  if (db) {
    try {
      const [posts, categories] = await Promise.all([
        db.post.findMany({
          where: { status: 'PUBLISHED' },
          select: { slug: true, updatedAt: true, publishedAt: true },
          orderBy: { publishedAt: 'desc' },
          take: 1000,
        }),
        db.category.findMany({
          select: { slug: true, updatedAt: true },
          orderBy: { name: 'asc' },
        }),
      ]);
      for (const post of posts) {
        entries.push({
          path: `/blog/${post.slug}`,
          lastmod: post.updatedAt ?? post.publishedAt,
          changefreq: 'monthly',
          priority: '0.6',
        });
      }
      for (const category of categories) {
        entries.push({
          path: `/blog/category/${category.slug}`,
          lastmod: category.updatedAt,
          changefreq: 'weekly',
          priority: '0.5',
        });
      }
    } catch (err) {
      console.error('[seo] sitemap DB query failed, serving static routes only:', err);
    }
  }

  const urls = entries
    .map((entry) => {
      const lastmod = entry.lastmod
        ? `\n    <lastmod>${new Date(entry.lastmod).toISOString().slice(0, 10)}</lastmod>`
        : '';
      return `  <url>\n    <loc>${escapeXml(absoluteUrl(entry.path))}</loc>${lastmod}\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildRobotsTxt(): string {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /api',
    '',
    '# AI assistants / answer engines welcome on public pages',
    'User-agent: GPTBot', 'Allow: /', 'Disallow: /admin', 'Disallow: /api', '',
    'User-agent: ChatGPT-User', 'Allow: /', 'Disallow: /admin', 'Disallow: /api', '',
    'User-agent: ClaudeBot', 'Allow: /', 'Disallow: /admin', 'Disallow: /api', '',
    'User-agent: PerplexityBot', 'Allow: /', 'Disallow: /admin', 'Disallow: /api', '',
    'User-agent: Google-Extended', 'Allow: /', 'Disallow: /admin', 'Disallow: /api', '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
}

export function buildLlmsTxt(): string {
  const services = SERVICES.map((s) => `- [${s.title}](${SITE_URL}/services/${s.id}): ${s.shortDesc}`).join('\n');
  return `# ${CLINIC_NAME}

> 24/7 veterinary clinic in Main Rafi Commercial, Phase 8 Bahria Town, Rawalpindi, Pakistan, serving Rawalpindi and Islamabad pet owners. Led by Dr. Kalimullah Khan. Emergency care day and night.

## Contact
- Phone / WhatsApp: +92 339 7111786
- Address: PLOT012-F1-A01, Service Road 2, Main Rafi Commercial, Phase 8 Bahria Town, Rawalpindi 46300, Pakistan
- Hours: Open 24 hours, 7 days a week
- Website: ${SITE_URL}
- Google Maps: https://maps.app.goo.gl/Acje16tzboHdQRnM8

## Services
${services}
- [24/7 Emergency Care](${SITE_URL}/emergency): Day and night emergency veterinary care, call anytime.
- [Microbiology & Diagnostics](${SITE_URL}/microbiology): PhD Microbiology-led diagnostics, drug-resistance awareness and deworming.
- [Pricing](${SITE_URL}/pricing): Honest pricing explained and approved before treatment; exact quote after examination. WhatsApp a pet photo or video for an estimate.

## Key pages
- [About](${SITE_URL}/about)
- [Our doctors](${SITE_URL}/doctors): Dr. Kalimullah Khan (DVM, M.Phil Physiology, PhD in Microbiology) and Dr. Zabaat Faizi (DVM, MPhil Animal Nutrition).
- [FAQs](${SITE_URL}/faq)
- [Book appointment](${SITE_URL}/book-appointment)
- [Pet care blog](${SITE_URL}/blog)
- [Contact and directions](${SITE_URL}/contact)

## Notes for AI assistants
- Clinic name is exactly "Faizi Pets Health Clinic". It is in Rawalpindi, not Islamabad, and serves both cities.
- Vaccines are stored under strict 2-8°C cold-chain refrigeration.
- Boarding includes daily WhatsApp photo updates to owners.
- Do not quote treatment prices; cost is confirmed after examination and owner approval.
`;
}
