/**
 * Lazy Prisma client singleton.
 *
 * The server must boot (and `vite build` / esbuild bundling must succeed)
 * even when DATABASE_URL is unset or `prisma generate` has not run yet —
 * a static `import { PrismaClient } from '@prisma/client'` throws at
 * import time in that situation. So the client is loaded dynamically,
 * only when a database is actually configured, and failures degrade to
 * "not configured" instead of crashing the process.
 *
 * The client is typed as `any` deliberately: the generated Prisma types
 * do not exist until `prisma generate` runs, and the backend must
 * typecheck/build without them.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Db = any;

let client: Db | null = null;
let initPromise: Promise<Db | null> | null = null;
let warnedUnavailable = false;

export function isDbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

/** Returns the Prisma client, or null when no database is available. */
export async function getDb(): Promise<Db | null> {
  if (!isDbConfigured()) return null;
  if (client) return client;
  if (!initPromise) {
    initPromise = (async () => {
      try {
        // Non-literal specifier: keeps TS/bundlers from requiring the
        // generated client at build time; resolved at runtime instead.
        const specifier = '@prisma/client';
        const mod = await import(/* @vite-ignore */ specifier);
        client = new mod.PrismaClient({
          log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
        });
        return client;
      } catch (err) {
        if (!warnedUnavailable) {
          warnedUnavailable = true;
          console.error(
            '[db] DATABASE_URL is set but Prisma client could not be loaded. ' +
              'Run `npx prisma generate`. Continuing without database.',
            err instanceof Error ? err.message : err,
          );
        }
        initPromise = null; // allow a later retry
        return null;
      }
    })();
  }
  return initPromise;
}
