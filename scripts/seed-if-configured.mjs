#!/usr/bin/env node
/**
 * Build-time seed guard.
 *
 * Runs the idempotent Prisma seed (prisma/seed.ts) only when the database
 * and admin credentials are configured in the environment (e.g. Vercel
 * Preview). Local/CI builds without those variables skip seeding and still
 * pass. When the variables ARE present, a seed failure fails the build so
 * the problem is visible instead of silently deploying without an admin.
 */
import { spawnSync } from 'node:child_process';

const required = ['DATABASE_URL', 'ADMIN_EMAIL', 'ADMIN_PASSWORD'];
const missing = required.filter((name) => !process.env[name]?.trim());

if (missing.length > 0) {
  console.log(
    `[seed-if-configured] Skipping seed — not configured: ${missing.join(', ')}. ` +
      'Set them in the deployment environment to create the admin user, categories and welcome draft.',
  );
  process.exit(0);
}

console.log('[seed-if-configured] Database and admin env present — running idempotent seed…');
const result = spawnSync('npx', ['tsx', 'prisma/seed.ts'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

if (result.error) {
  console.error('[seed-if-configured] Failed to start seed:', result.error);
  process.exit(1);
}
process.exit(result.status ?? 1);
