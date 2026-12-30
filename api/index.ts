/**
 * Vercel serverless entry point.
 * Reuses the exact same Express app as the standalone server
 * (server/index.ts) — API routes, sitemap/robots, SEO injection and
 * SPA shell serving. Static assets in dist/ are served by Vercel's
 * filesystem layer and bundled into the function via vercel.json
 * includeFiles so the SEO shell reader can find dist/index.html.
 */
import { app } from '../server/index.js';

export default app;
