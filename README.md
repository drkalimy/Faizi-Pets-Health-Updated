# Faizi Pets Health Clinic — Website & Blog CMS

Official website for **Faizi Pets Health Clinic**, a 24/7 veterinary hospital at
Commercial Dr, Bahria Safari Valley, Phase 8 Bahria Town, Rawalpindi 46300, Pakistan.
Phone / WhatsApp: **+92 339 7111786**. Medical team: Dr. Kalimullah Khan
(DVM, MPhil, PhD) and Dr. Zabaat Faizi (DVM, MPhil).

Production domain: <https://www.faizipets.com>

> Status: this branch (`feature/vite-cms-upgrade`) is under development and is
> **not deployed**. Nothing here should be read as a claim that the new CMS is
> live. Do not point the production domain at it without the owner's approval.

---

## Architecture

This is deliberately **not** a Next.js app. The existing React + TypeScript +
Vite single-page app was kept, and a small backend was added beside it in the
same repository and on the same domain:

| Layer | Technology | Location |
| --- | --- | --- |
| Frontend | React 19 + TypeScript + Vite, react-router, Tailwind CSS v4 | `src/`, `index.html` |
| API server | Express (TypeScript) — REST API, admin auth, uploads, dynamic `sitemap.xml`, SEO meta injection | `server/` |
| Database | PostgreSQL via Prisma ORM | `prisma/` |
| Image storage | Cloudinary (blog covers / admin uploads) | configured via env vars |
| Static assets | Vite `public/` (favicon, logo, robots.txt, OG image) | `public/` |

In production a **single Node process** serves everything: the built SPA from
`dist/`, the API under `/api`, and `/sitemap.xml`. That keeps one origin, one
domain, and no CORS complexity for normal use.

### Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage |
| `/services/:slug` | Individual service pages |
| `/about`, `/gallery`, `/contact` | Clinic info pages |
| `/book-appointment` | Appointment booking (phone/WhatsApp conversion) |
| `/blog` | Blog index |
| `/blog/:slug` | Blog article |
| `/blog/category/:slug` | Blog category archive |
| `/admin` | Admin dashboard (login required, `noindex`, disallowed in robots.txt) |

---

## Features

- Premium responsive marketing site (services, doctors, gallery, FAQs,
  vaccine/deworming calculator, appointment booking via phone/WhatsApp).
- **Blog CMS** with a secure admin dashboard: create/edit posts in Markdown,
  categories and tags, cover-image upload to Cloudinary, draft/published
  status, and per-post SEO fields (meta title/description, canonical, OG image).
- **Local SEO**: `VeterinaryCare` + `FAQPage` JSON-LD, geo meta tags,
  canonical URLs, Open Graph/Twitter cards, dynamic sitemap including
  published posts, and server-side meta/structured-data injection for blog
  and service URLs (see SEO notes and limitations below).
- Security basics: hashed admin passwords, signed session tokens, rate
  limiting, security headers, sanitized Markdown rendering, and `/admin` +
  `/api` excluded from crawling.

---

## Local development

### Prerequisites

- Node.js 20+ (18 minimum) and npm
- A PostgreSQL database — a free [Neon](https://neon.tech) or
  [Supabase](https://supabase.com) project, or a local Postgres
- A free [Cloudinary](https://cloudinary.com) account (only needed to test
  image uploads)

### Setup

```bash
npm install
cp .env.example .env   # then fill in DATABASE_URL, AUTH_SECRET, ADMIN_*, CLOUDINARY_*
npm run db:generate    # generate the Prisma client
npm run db:migrate     # create/apply database migrations (dev)
npm run db:seed        # create the first admin user + seed content
npm run dev            # API on :3001 and Vite frontend on :5173 together
```

Open <http://localhost:5173>. The Vite dev server proxies `/api`,
`/sitemap.xml` and `/robots.txt` to the Express API on
<http://localhost:3001>, so the frontend always uses same-origin relative URLs.

> Note on `robots.txt` / `sitemap.xml` in development: there is intentionally
> **no static `public/sitemap.xml`** — the Express server generates it
> dynamically from published content, and Vite proxies it in dev.
> `public/robots.txt` is served statically by Vite in dev (and as a fallback
> in production); its contents must match what the server serves.

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Run API (`tsx watch server/index.ts`) + Vite together |
| `npm run dev:web` | Frontend only (Vite, port 5173) |
| `npm run dev:api` | API only (port 3001, or `PORT`) |
| `npm run build` | `prisma generate` + Vite build to `dist/` + bundle server to `dist-server/` |
| `npm run build:web` | Frontend build only |
| `npm run preview` | Preview the frontend build (port 4173, API proxied) |
| `npm start` | Run the production server (`node dist-server/index.js`) |
| `npm run lint` / `npm run typecheck` | `tsc --noEmit` (strict) |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:validate` | Validate the Prisma schema |
| `npm run db:migrate` | Create/apply migrations in development |
| `npm run db:deploy` | Apply migrations in production (no prompts) |
| `npm run db:seed` | Seed admin user + initial content |
| `npm run db:studio` | Open Prisma Studio to inspect data |

---

## Environment variables

See [`.env.example`](.env.example) for the full annotated template. Summary:

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string (Neon/Supabase/local) |
| `AUTH_SECRET` | Yes | Signs admin session tokens (`openssl rand -hex 32`) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` | For seeding | First admin account created by `npm run db:seed` |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | For uploads | Cloudinary image storage |
| `SITE_URL` | Yes (prod) | Canonical origin, `https://www.faizipets.com` (no trailing slash) |
| `PORT` | No | API port (default `3001`; hosts usually inject it) |
| `NODE_ENV` | No | `development` / `production` |
| `VITE_API_URL` | No | Only if the API is ever served from a different origin |

Never commit a real `.env` (it is gitignored). In production, set variables in
the host's dashboard/secret store.

### Cloudinary setup

1. Create a free account at <https://cloudinary.com>.
2. From the dashboard, copy **Cloud name**, **API key** and **API secret**
   into `.env` (or the host's env settings).
3. Uploads from the admin dashboard are stored in Cloudinary and served from
   its CDN; the database only stores the resulting URLs. Keep the API secret
   server-side only — never expose it in frontend code or `VITE_*` variables.

---

## Admin usage

1. Go to `/admin` and sign in with the seeded admin email/password.
2. **Change the seeded password immediately** after first login, and use a
   unique password not reused anywhere else.
3. From the dashboard you can manage blog posts (and any other CMS content
   the build exposes). Sign out when finished, especially on shared computers.
4. The admin area is excluded from search engines (`robots.txt` + `noindex`)
   but that is not a security control — the login and server-side auth are.

## Publishing a blog post

1. In `/admin`, create a new post and write the body in **Markdown**
   (headings `##`, lists, links, images and tables are styled by
   `.article-content` in `src/index.css`).
2. Set a clear **title** and check the auto-generated **slug** — the slug
   becomes `/blog/<slug>`; avoid changing it after publishing (it breaks
   existing links and search rankings).
3. Add an **excerpt**, a **category**, relevant **tags**, and upload a
   **cover image** (goes to Cloudinary). Add descriptive alt text.
4. Fill the SEO fields: meta title (~50–60 characters), meta description
   (~150–160 characters, mention Rawalpindi/Bahria Town where natural), and
   confirm the canonical/OG image.
5. Save as **draft** to preview; switch to **published** when ready. Only
   published posts appear on `/blog`, in category archives, and in
   `sitemap.xml`.
6. After publishing, open the live URL, check it on mobile, and share the
   link (WhatsApp/Facebook) to confirm the preview image and title look right.

---

## SEO notes and limitations

What is implemented:

- Homepage `VeterinaryCare` + `FAQPage` JSON-LD, local geo meta tags,
  canonical, Open Graph/Twitter cards with a real OG image
  (`/images/doctor/doctor2.jpg`, 1024×819).
- Crawler-readable semantic fallback content in `index.html` with links to
  the real routes.
- Dynamic `/sitemap.xml` from the server (static pages + published posts and
  categories); `robots.txt` allows the site and disallows `/admin` and `/api`.
- Server-side injection of per-page title/meta/OG/structured data for blog
  and service URLs, so crawlers and social scrapers see correct previews
  without executing JavaScript.

Honest limitation: this is a **single-page app with server SEO injection, not
full server-side rendering (SSR)**. The article/service body content is still
rendered client-side by React. Modern Google rendering usually handles this,
but indexing can be slower and less reliable than true SSR/prerendering, and
some non-Google crawlers only see the injected head tags plus fallback
content. If blog SEO becomes a major growth channel, the next step would be
prerendering published posts at publish time or migrating those routes to an
SSR framework — that is a deliberate future decision, not something this
branch claims to have done.

Also keep the clinic's Google Business Profile, Facebook and Instagram
details consistent with the site (same name, address, phone) — for local
search that matters as much as on-page SEO.

---

## Deployment (free-tier friendly)

The app needs **one long-running Node process + PostgreSQL + Cloudinary**.
Suitable options:

- **Render / Railway / Fly.io** — deploy the repo as a Node web service:
  build command `npm run build`, start command `npm start`, set all env vars,
  run `npm run db:deploy` against the production database before first start.
  Free tiers exist but may sleep when idle (slow first request) and have
  usage limits — check current plan terms before relying on them.
- **A small VPS** (e.g. Hetzner/DigitalOcean) — run `npm start` behind
  Nginx/Caddy with HTTPS (Let's Encrypt) and a process manager (systemd/pm2).
  Most control, small monthly cost, you own updates and backups.
- **Database**: Neon or Supabase free Postgres works well with Prisma; use
  the pooled connection string if the provider offers one.
- **Images**: Cloudinary free tier.

Not suitable as-is: **static-only hosting (e.g. Vercel/Netlify static) cannot
run the Express API** — the blog CMS, admin login, uploads and dynamic
sitemap would not work without adapting the server to that platform's
serverless model. Don't split the frontend onto a static host unless the API
is deliberately hosted elsewhere and `VITE_API_URL`/CORS are configured.

### Production checklist

- [ ] All env vars set on the host; `NODE_ENV=production`,
      `SITE_URL=https://www.faizipets.com`
- [ ] Strong unique `AUTH_SECRET` and admin password (seeded default changed)
- [ ] `npm run db:deploy` applied to the production database
- [ ] HTTPS enabled; `www` and apex domain both resolve, one redirects to the
      canonical `https://www.faizipets.com`
- [ ] `/sitemap.xml` loads and lists published posts; submit it in Google
      Search Console
- [ ] `/admin` requires login; `/robots.txt` disallows `/admin` and `/api`
- [ ] Blog post, category, service, booking and contact pages checked on a
      real phone
- [ ] Social preview checked (WhatsApp/Facebook) for homepage and a blog post
- [ ] Database backups scheduled (below) and a restore tested once
- [ ] Owner approval obtained before any production domain switch

---

## Security

- Admin passwords are hashed; sessions are signed with `AUTH_SECRET`
  (rotating it logs everyone out). Keep both secret and out of git.
- Markdown is sanitized before rendering — never render raw user HTML.
- Rate limiting and security headers are applied on the API; keep
  dependencies updated (`npm audit`, regular `npm update` review).
- Uploads go to Cloudinary; validate file type/size server-side and never
  trust client-provided filenames.
- `.env*` files are gitignored except `.env.example`, which must only ever
  contain placeholders.

## Backups

- **Database**: enable the provider's automatic backups (Neon/Supabase) or
  schedule `pg_dump` on a VPS; keep at least one copy off the same host.
  Test a restore into a scratch database before you need it.
- **Images**: originals live in Cloudinary; periodically export the media
  library or keep local copies of important originals.
- **Code**: this git repository — push regularly; tags/releases make rollbacks
  easier.

---

## License

Copyright © Faizi Pets Health Clinic. All rights reserved.
