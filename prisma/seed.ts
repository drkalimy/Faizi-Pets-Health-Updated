import 'dotenv/config';
import bcrypt from 'bcryptjs';

/**
 * Idempotent seed:
 *  - Admin user from ADMIN_EMAIL / ADMIN_PASSWORD / ADMIN_NAME (skipped
 *    with a warning when not set). Re-running updates name/role/password
 *    to match the env, so it doubles as an admin password reset.
 *  - Generic blog categories.
 *  - One clearly-marked DRAFT welcome post (never published automatically,
 *    no medical claims), created only when an admin author exists and
 *    never overwritten on re-runs.
 *
 * Requires DATABASE_URL and a generated Prisma client
 * (`npx prisma generate && npx prisma migrate deploy` first).
 */

const CATEGORIES = [
  { name: 'Pet Health', slug: 'pet-health', description: 'General pet health and wellness guidance.' },
  { name: 'Vaccination', slug: 'vaccination', description: 'Vaccination schedules and immunization updates.' },
  { name: 'Nutrition', slug: 'nutrition', description: 'Pet food, diets and feeding guidance.' },
  { name: 'Grooming', slug: 'grooming', description: 'Grooming, hygiene and coat care tips.' },
  { name: 'Clinic News', slug: 'clinic-news', description: 'News and announcements from Faizi Pets Health Clinic.' },
];

const WELCOME_SLUG = 'welcome-to-the-faizi-pets-blog';

async function main(): Promise<void> {
  if (!process.env.DATABASE_URL?.trim()) {
    console.error('[seed] DATABASE_URL is not set — nothing to seed. Set it and re-run.');
    process.exitCode = 1;
    return;
  }

  // Dynamic import so a missing generated client gives a clear message.
  const specifier = '@prisma/client';
  let PrismaClient: new () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any;
    $disconnect: () => Promise<void>;
  };
  try {
    ({ PrismaClient } = await import(/* @vite-ignore */ specifier));
  } catch {
    console.error('[seed] Prisma client not generated. Run `npx prisma generate` first.');
    process.exitCode = 1;
    return;
  }

  const prisma = new PrismaClient();
  try {
    // --- Categories -------------------------------------------------------
    for (const category of CATEGORIES) {
      await prisma.category.upsert({
        where: { slug: category.slug },
        update: { name: category.name, description: category.description },
        create: category,
      });
    }
    console.log(`[seed] Categories ready (${CATEGORIES.length}).`);

    // --- Admin user -------------------------------------------------------
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    const name = process.env.ADMIN_NAME?.trim() || 'Faizi Pets Admin';

    if (!email || !password) {
      console.warn(
        '[seed] ADMIN_EMAIL / ADMIN_PASSWORD not set — skipping admin user and welcome draft. ' +
          'Set them in the environment and re-run `npm run db:seed` to create the admin login.',
      );
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const admin = await prisma.user.upsert({
      where: { email },
      update: { name, role: 'ADMIN', passwordHash },
      create: { email, name, role: 'ADMIN', passwordHash },
    });
    console.log(`[seed] Admin user ready: ${admin.email}`);

    // --- Welcome draft (create-only; edits are never overwritten) ---------
    const clinicNews = await prisma.category.findUnique({
      where: { slug: 'clinic-news' },
      select: { id: true },
    });
    const welcome = await prisma.post.upsert({
      where: { slug: WELCOME_SLUG },
      update: {},
      create: {
        title: 'Welcome to the Faizi Pets Blog (Draft)',
        slug: WELCOME_SLUG,
        excerpt:
          'A starter draft for the Faizi Pets Health Clinic blog. Edit or delete it from the admin dashboard before publishing anything.',
        content: [
          '# Welcome to the Faizi Pets Blog',
          '',
          'This is a **draft** placeholder created during setup. It is not published and makes no medical claims.',
          '',
          'Use the admin dashboard to write your first real article — for example, clinic news, grooming tips, or nutrition guidance — then publish it when it is ready.',
          '',
          'You can safely edit or delete this draft at any time.',
        ].join('\n'),
        status: 'DRAFT',
        seoTitle: 'Welcome to the Faizi Pets Blog',
        seoDescription:
          'Pet care articles and clinic news from Faizi Pets Health Clinic, Bahria Town Rawalpindi.',
        authorId: admin.id,
        categoryId: clinicNews?.id ?? null,
      },
    });
    console.log(`[seed] Welcome draft ready (status: ${welcome.status}, slug: ${welcome.slug}).`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error('[seed] Failed:', err);
  process.exitCode = 1;
});
