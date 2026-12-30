import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { getDb } from '../db.js';
import {
  clearSessionCookie,
  createSessionToken,
  isAuthConfigured,
  sessionUserFromRequest,
  setSessionCookie,
} from '../auth.js';
import { postInclude, postListSelect, serializePost } from '../posts.js';
import {
  WHATSAPP_NUMBER,
  asyncHandler,
  dbUnavailableBody,
  isDbConfigured,
  paginationMeta,
  parsePagination,
} from '../utils.js';

export const publicRouter = Router();

// ---------------------------------------------------------------------------
// Health
// ---------------------------------------------------------------------------

publicRouter.get('/health', (_req, res) => {
  res.json({ ok: true, db: isDbConfigured() ? 'configured' : 'not-configured' });
});

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please wait a few minutes and try again.' },
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('A valid email is required.'),
  password: z.string().min(1, 'Password is required.'),
});

publicRouter.post(
  '/auth/login',
  loginLimiter,
  asyncHandler(async (req, res) => {
    const { email, password } = loginSchema.parse(req.body ?? {});
    const db = await getDb();
    if (!db) {
      res.status(503).json(dbUnavailableBody());
      return;
    }
    if (!isAuthConfigured()) {
      res.status(503).json({ error: 'Authentication is not configured on the server (AUTH_SECRET).' });
      return;
    }
    const user = await db.user.findUnique({ where: { email } });
    // Compare against a dummy hash when the user is missing so response
    // timing does not reveal whether an email exists.
    const hash =
      user?.passwordHash ?? '$2a$10$invalidinvalidinvalidinvalidinvalidinvalidinvalidinv';
    const ok = await bcrypt.compare(password, hash).catch(() => false);
    if (!user || !ok) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }
    const sessionUser = { id: user.id, email: user.email, name: user.name, role: user.role };
    const token = createSessionToken(sessionUser);
    if (!token) {
      res.status(503).json({ error: 'Authentication is not configured on the server (AUTH_SECRET).' });
      return;
    }
    setSessionCookie(res, token);
    res.json({ user: sessionUser });
  }),
);

publicRouter.post('/auth/logout', (_req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

publicRouter.get(
  '/auth/me',
  asyncHandler(async (req, res) => {
    const session = sessionUserFromRequest(req);
    if (!session) {
      res.status(401).json({ error: 'Not signed in.' });
      return;
    }
    // Refresh name/role from the DB when available.
    const db = await getDb();
    if (db) {
      const user = await db.user
        .findUnique({
          where: { id: session.id },
          select: { id: true, email: true, name: true, role: true },
        })
        .catch(() => null);
      if (!user) {
        clearSessionCookie(res);
        res.status(401).json({ error: 'Not signed in.' });
        return;
      }
      res.json({ user });
      return;
    }
    res.json({ user: session });
  }),
);

// ---------------------------------------------------------------------------
// Public blog
// ---------------------------------------------------------------------------

publicRouter.get(
  '/posts',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req);
    const db = await getDb();
    if (!db) {
      // Graceful empty state so the frontend can render "no posts yet".
      res.json({
        posts: [],
        categories: [],
        dbConfigured: false,
        pagination: paginationMeta(page, limit, 0),
      });
      return;
    }

    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    const tag = typeof req.query.tag === 'string' ? req.query.tag.trim() : '';
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';

    const where: Record<string, unknown> = { status: 'PUBLISHED' };
    if (category) where.category = { slug: category };
    if (tag) where.tags = { some: { slug: tag } };
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { excerpt: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [posts, total, categories] = await Promise.all([
      db.post.findMany({
        where,
        select: postListSelect,
        orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
        skip,
        take: limit,
      }),
      db.post.count({ where }),
      db.category.findMany({
        orderBy: { name: 'asc' },
        select: {
          id: true,
          name: true,
          slug: true,
          description: true,
          _count: { select: { posts: { where: { status: 'PUBLISHED' } } } },
        },
      }),
    ]);

    res.json({
      posts: posts.map((p: unknown) => serializePost(p)),
      categories: categories.map((c: { _count: { posts: number } }) => ({
        ...c,
        postCount: c._count.posts,
        _count: undefined,
      })),
      dbConfigured: true,
      pagination: paginationMeta(page, limit, total),
    });
  }),
);

publicRouter.get(
  '/posts/:slug',
  asyncHandler(async (req, res) => {
    const db = await getDb();
    if (!db) {
      res.status(404).json({ error: 'Post not found.', dbConfigured: false });
      return;
    }
    const post = await db.post.findFirst({
      where: { slug: req.params.slug, status: 'PUBLISHED' },
      include: postInclude,
    });
    if (!post) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    res.json({ post: serializePost(post, { withContentHtml: true }) });
  }),
);

publicRouter.get(
  '/categories',
  asyncHandler(async (_req, res) => {
    const db = await getDb();
    if (!db) {
      res.json({ categories: [], dbConfigured: false });
      return;
    }
    const categories = await db.category.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        _count: { select: { posts: { where: { status: 'PUBLISHED' } } } },
      },
    });
    res.json({
      categories: categories.map((c: { _count: { posts: number } }) => ({
        ...c,
        postCount: c._count.posts,
        _count: undefined,
      })),
      dbConfigured: true,
    });
  }),
);

publicRouter.get(
  '/categories/:slug',
  asyncHandler(async (req, res) => {
    const db = await getDb();
    if (!db) {
      res.status(404).json({ error: 'Category not found.', dbConfigured: false });
      return;
    }
    const category = await db.category.findUnique({
      where: { slug: req.params.slug },
      select: { id: true, name: true, slug: true, description: true },
    });
    if (!category) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }
    const { page, limit, skip } = parsePagination(req);
    const where = { status: 'PUBLISHED', categoryId: category.id };
    const [posts, total] = await Promise.all([
      db.post.findMany({
        where,
        select: postListSelect,
        orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
        skip,
        take: limit,
      }),
      db.post.count({ where }),
    ]);
    res.json({
      category: { ...category, postCount: total },
      posts: posts.map((p: unknown) => serializePost(p)),
      dbConfigured: true,
      pagination: paginationMeta(page, limit, total),
    });
  }),
);

publicRouter.get(
  '/tags',
  asyncHandler(async (_req, res) => {
    const db = await getDb();
    if (!db) {
      res.json({ tags: [], dbConfigured: false });
      return;
    }
    const tags = await db.tag.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        slug: true,
        _count: { select: { posts: { where: { status: 'PUBLISHED' } } } },
      },
    });
    res.json({
      tags: tags.map((t: { _count: { posts: number } }) => ({
        ...t,
        postCount: t._count.posts,
        _count: undefined,
      })),
      dbConfigured: true,
    });
  }),
);

// ---------------------------------------------------------------------------
// Appointments (public booking -> DB + WhatsApp handoff)
// ---------------------------------------------------------------------------

const appointmentLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many booking requests. Please contact the clinic on WhatsApp directly.' },
});

const optionalEmail = z
  .union([z.string().trim().email('A valid email is required.'), z.literal(''), z.null()])
  .optional()
  .transform((v) => (v ? v : undefined));

export const appointmentSchema = z.object({
  ownerName: z.string().trim().min(2, 'Your name is required.').max(120),
  phone: z
    .string()
    .trim()
    .min(7, 'A valid phone number is required.')
    .max(25)
    .regex(/^[+\d][\d\s\-()]*$/, 'A valid phone number is required.'),
  email: optionalEmail,
  petName: z.string().trim().min(1, "Your pet's name is required.").max(80),
  petType: z.string().trim().min(1, 'Pet type is required.').max(60),
  service: z.string().trim().min(1, 'Please choose a service.').max(160),
  preferredDate: z
    .string()
    .trim()
    .min(1, 'Preferred date is required.')
    .refine((v) => !Number.isNaN(Date.parse(v)), 'Preferred date must be a valid date.'),
  preferredTime: z.string().trim().min(1, 'Preferred time is required.').max(60),
  notes: z.string().trim().max(2000).optional().nullable(),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;

export function buildWhatsappUrl(input: AppointmentInput): string {
  const lines = [
    'Hello Faizi Pets Health Clinic, I would like to book an appointment.',
    '',
    `Owner: ${input.ownerName}`,
    `Phone: ${input.phone}`,
    ...(input.email ? [`Email: ${input.email}`] : []),
    `Pet: ${input.petName} (${input.petType})`,
    `Service: ${input.service}`,
    `Preferred date: ${input.preferredDate}`,
    `Preferred time: ${input.preferredTime}`,
    ...(input.notes ? [`Notes: ${input.notes}`] : []),
  ];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

publicRouter.post(
  '/appointments',
  appointmentLimiter,
  asyncHandler(async (req, res) => {
    const input = appointmentSchema.parse(req.body ?? {});
    const whatsappUrl = buildWhatsappUrl(input);

    const db = await getDb();
    if (!db) {
      // Booking must never dead-end: hand the frontend the WhatsApp link.
      res.status(503).json({
        error: 'Online booking storage is not configured yet. Please confirm on WhatsApp.',
        dbConfigured: false,
        whatsappUrl,
      });
      return;
    }

    try {
      const appointment = await db.appointment.create({
        data: {
          ownerName: input.ownerName,
          phone: input.phone,
          email: input.email ?? null,
          petName: input.petName,
          petType: input.petType,
          service: input.service,
          preferredDate: new Date(input.preferredDate),
          preferredTime: input.preferredTime,
          notes: input.notes?.trim() ? input.notes.trim() : null,
        },
        select: { id: true },
      });
      res.status(201).json({ ok: true, id: appointment.id, whatsappUrl });
    } catch (err) {
      console.error('[appointments] failed to save booking:', err);
      res.status(503).json({
        error: 'We could not save your booking online. Please confirm on WhatsApp.',
        whatsappUrl,
      });
    }
  }),
);
