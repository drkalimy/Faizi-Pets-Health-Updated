import crypto from 'node:crypto';
import { Router } from 'express';
import { z } from 'zod';
import { requireAdmin, requireAuth } from '../auth.js';
import { postInclude, postListSelect, resolveTagIds, serializePost, uniquePostSlug } from '../posts.js';
import {
  asyncHandler,
  nullIfEmpty,
  paginationMeta,
  parsePagination,
  requireDb,
  slugify,
} from '../utils.js';
import type { Db } from '../db.js';

export const adminRouter = Router();

// Every admin route requires a signed-in user.
adminRouter.use(requireAuth);

// ---------------------------------------------------------------------------
// Media signing (works without a DB, so it sits before requireDb)
// ---------------------------------------------------------------------------

adminRouter.post('/media/sign', (req, res) => {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  if (!cloudName || !apiKey || !apiSecret) {
    res.status(503).json({
      error: 'Image uploads are not configured yet (Cloudinary environment variables missing).',
    });
    return;
  }
  const folder =
    (typeof req.body?.folder === 'string' && req.body.folder.trim()) ||
    process.env.CLOUDINARY_FOLDER?.trim() ||
    'faizi-pets';
  const timestamp = Math.floor(Date.now() / 1000);
  // Cloudinary signature: sha1 of alphabetically-sorted params + api_secret.
  const signature = crypto
    .createHash('sha1')
    .update(`folder=${folder}&timestamp=${timestamp}${apiSecret}`)
    .digest('hex');
  res.json({
    timestamp,
    signature,
    apiKey,
    cloudName,
    folder,
    uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
  });
});

// Everything below needs the database.
adminRouter.use(requireDb);

function db(res: { locals: Record<string, unknown> }): Db {
  return res.locals.db as Db;
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

const optionalUrl = z
  .union([z.string().trim().url('Must be a valid URL.'), z.literal(''), z.null()])
  .optional()
  .transform((v) => nullIfEmpty(v ?? null));

const optionalText = (max: number) =>
  z
    .union([z.string().trim().max(max), z.null()])
    .optional()
    .transform((v) => nullIfEmpty(v ?? null));

const postSchema = z.object({
  title: z.string().trim().min(3, 'Title is required.').max(220),
  slug: z.string().trim().max(160).optional().nullable(),
  excerpt: optionalText(600),
  content: z.string().min(1, 'Content is required.').max(200_000),
  featuredImage: optionalUrl,
  featuredImageAlt: optionalText(300),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
  seoTitle: optionalText(220),
  seoDescription: optionalText(400),
  canonicalUrl: optionalUrl,
  categoryId: z.union([z.string().trim().min(1), z.null()]).optional().transform((v) => v ?? null),
  tagIds: z.array(z.string().trim().min(1)).max(50).optional(),
  tags: z.array(z.string().trim().min(1).max(80)).max(50).optional(),
  publishedAt: z
    .union([z.string().trim(), z.null()])
    .optional()
    .transform((v) => {
      if (!v) return null;
      const date = new Date(v);
      return Number.isNaN(date.getTime()) ? null : date;
    }),
});

const categorySchema = z.object({
  name: z.string().trim().min(2, 'Name is required.').max(120),
  slug: z.string().trim().max(160).optional().nullable(),
  description: optionalText(600),
});

const tagSchema = z.object({
  name: z.string().trim().min(1, 'Name is required.').max(80),
  slug: z.string().trim().max(160).optional().nullable(),
});

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------

adminRouter.get(
  '/posts',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req, 20);
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const status = typeof req.query.status === 'string' ? req.query.status.trim().toUpperCase() : '';

    const where: Record<string, unknown> = {};
    if (status === 'DRAFT' || status === 'PUBLISHED') where.status = status;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { excerpt: { contains: search, mode: 'insensitive' } },
        { slug: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [posts, total] = await Promise.all([
      db(res).post.findMany({
        where,
        select: postListSelect,
        orderBy: { updatedAt: 'desc' },
        skip,
        take: limit,
      }),
      db(res).post.count({ where }),
    ]);
    res.json({
      posts: posts.map((p: unknown) => serializePost(p)),
      pagination: paginationMeta(page, limit, total),
    });
  }),
);

adminRouter.get(
  '/posts/:id',
  asyncHandler(async (req, res) => {
    const post = await db(res).post.findUnique({
      where: { id: req.params.id },
      include: postInclude,
    });
    if (!post) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    res.json({ post: serializePost(post, { withContentHtml: true }) });
  }),
);

adminRouter.get(
  '/posts/:id/preview',
  asyncHandler(async (req, res) => {
    const post = await db(res).post.findUnique({
      where: { id: req.params.id },
      include: postInclude,
    });
    if (!post) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    res.json({ post: serializePost(post, { withContentHtml: true }) });
  }),
);

adminRouter.post(
  '/posts',
  asyncHandler(async (req, res) => {
    const input = postSchema.parse(req.body ?? {});
    const status = input.status ?? 'DRAFT';
    const slug = await uniquePostSlug(db(res), input.slug?.trim() || input.title);
    const tagIds = await resolveTagIds(db(res), input.tagIds, input.tags);

    const post = await db(res).post.create({
      data: {
        title: input.title,
        slug,
        excerpt: input.excerpt,
        content: input.content,
        featuredImage: input.featuredImage,
        featuredImageAlt: input.featuredImageAlt,
        status,
        seoTitle: input.seoTitle,
        seoDescription: input.seoDescription,
        canonicalUrl: input.canonicalUrl,
        publishedAt: input.publishedAt ?? (status === 'PUBLISHED' ? new Date() : null),
        authorId: req.user!.id,
        categoryId: input.categoryId,
        ...(tagIds ? { tags: { connect: tagIds.map((id) => ({ id })) } } : {}),
      },
      include: postInclude,
    });
    res.status(201).json({ post: serializePost(post, { withContentHtml: true }) });
  }),
);

adminRouter.put(
  '/posts/:id',
  asyncHandler(async (req, res) => {
    const input = postSchema.parse(req.body ?? {});
    const existing = await db(res).post.findUnique({
      where: { id: req.params.id },
      select: { id: true, slug: true, status: true, publishedAt: true },
    });
    if (!existing) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }

    const status = input.status ?? existing.status;
    const desiredSlug = input.slug?.trim() ? slugify(input.slug) : existing.slug;
    if (desiredSlug !== existing.slug) {
      const clash = await db(res).post.findUnique({
        where: { slug: desiredSlug },
        select: { id: true },
      });
      if (clash && clash.id !== existing.id) {
        res.status(409).json({ error: `The slug "${desiredSlug}" is already used by another post.` });
        return;
      }
    }

    const tagIds = await resolveTagIds(db(res), input.tagIds, input.tags);
    const post = await db(res).post.update({
      where: { id: existing.id },
      data: {
        title: input.title,
        slug: desiredSlug,
        excerpt: input.excerpt,
        content: input.content,
        featuredImage: input.featuredImage,
        featuredImageAlt: input.featuredImageAlt,
        status,
        seoTitle: input.seoTitle,
        seoDescription: input.seoDescription,
        canonicalUrl: input.canonicalUrl,
        publishedAt:
          input.publishedAt ??
          existing.publishedAt ??
          (status === 'PUBLISHED' ? new Date() : null),
        categoryId: input.categoryId,
        ...(tagIds ? { tags: { set: tagIds.map((id) => ({ id })) } } : {}),
      },
      include: postInclude,
    });
    res.json({ post: serializePost(post, { withContentHtml: true }) });
  }),
);

adminRouter.delete(
  '/posts/:id',
  asyncHandler(async (req, res) => {
    const existing = await db(res).post.findUnique({
      where: { id: req.params.id },
      select: { id: true },
    });
    if (!existing) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    await db(res).post.delete({ where: { id: existing.id } });
    res.json({ ok: true });
  }),
);

adminRouter.post(
  '/posts/:id/publish',
  asyncHandler(async (req, res) => {
    const existing = await db(res).post.findUnique({
      where: { id: req.params.id },
      select: { id: true, publishedAt: true },
    });
    if (!existing) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    const post = await db(res).post.update({
      where: { id: existing.id },
      data: { status: 'PUBLISHED', publishedAt: existing.publishedAt ?? new Date() },
      include: postInclude,
    });
    res.json({ post: serializePost(post, { withContentHtml: true }) });
  }),
);

adminRouter.post(
  '/posts/:id/unpublish',
  asyncHandler(async (req, res) => {
    const existing = await db(res).post.findUnique({
      where: { id: req.params.id },
      select: { id: true },
    });
    if (!existing) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    const post = await db(res).post.update({
      where: { id: existing.id },
      data: { status: 'DRAFT' },
      include: postInclude,
    });
    res.json({ post: serializePost(post, { withContentHtml: true }) });
  }),
);

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

adminRouter.get(
  '/categories',
  asyncHandler(async (_req, res) => {
    const categories = await db(res).category.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        createdAt: true,
        updatedAt: true,
        _count: { select: { posts: true } },
      },
    });
    res.json({
      categories: categories.map((c: { _count: { posts: number } }) => ({
        ...c,
        postCount: c._count.posts,
        _count: undefined,
      })),
    });
  }),
);

adminRouter.post(
  '/categories',
  asyncHandler(async (req, res) => {
    const input = categorySchema.parse(req.body ?? {});
    const slug = slugify(input.slug?.trim() || input.name);
    const clash = await db(res).category.findUnique({ where: { slug }, select: { id: true } });
    if (clash) {
      res.status(409).json({ error: `A category with the slug "${slug}" already exists.` });
      return;
    }
    const category = await db(res).category.create({
      data: { name: input.name, slug, description: input.description },
    });
    res.status(201).json({ category });
  }),
);

adminRouter.put(
  '/categories/:id',
  asyncHandler(async (req, res) => {
    const input = categorySchema.parse(req.body ?? {});
    const existing = await db(res).category.findUnique({
      where: { id: req.params.id },
      select: { id: true, slug: true },
    });
    if (!existing) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }
    const slug = input.slug?.trim() ? slugify(input.slug) : existing.slug;
    if (slug !== existing.slug) {
      const clash = await db(res).category.findUnique({ where: { slug }, select: { id: true } });
      if (clash && clash.id !== existing.id) {
        res.status(409).json({ error: `A category with the slug "${slug}" already exists.` });
        return;
      }
    }
    const category = await db(res).category.update({
      where: { id: existing.id },
      data: { name: input.name, slug, description: input.description },
    });
    res.json({ category });
  }),
);

adminRouter.delete(
  '/categories/:id',
  asyncHandler(async (req, res) => {
    const existing = await db(res).category.findUnique({
      where: { id: req.params.id },
      select: { id: true },
    });
    if (!existing) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }
    // Posts keep existing with categoryId set to null (schema onDelete).
    await db(res).category.delete({ where: { id: existing.id } });
    res.json({ ok: true });
  }),
);

// ---------------------------------------------------------------------------
// Tags
// ---------------------------------------------------------------------------

adminRouter.get(
  '/tags',
  asyncHandler(async (_req, res) => {
    const tags = await db(res).tag.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        slug: true,
        createdAt: true,
        updatedAt: true,
        _count: { select: { posts: true } },
      },
    });
    res.json({
      tags: tags.map((t: { _count: { posts: number } }) => ({
        ...t,
        postCount: t._count.posts,
        _count: undefined,
      })),
    });
  }),
);

adminRouter.post(
  '/tags',
  asyncHandler(async (req, res) => {
    const input = tagSchema.parse(req.body ?? {});
    const slug = slugify(input.slug?.trim() || input.name);
    const clash = await db(res).tag.findUnique({ where: { slug }, select: { id: true } });
    if (clash) {
      res.status(409).json({ error: `A tag with the slug "${slug}" already exists.` });
      return;
    }
    const tag = await db(res).tag.create({ data: { name: input.name, slug } });
    res.status(201).json({ tag });
  }),
);

adminRouter.put(
  '/tags/:id',
  asyncHandler(async (req, res) => {
    const input = tagSchema.parse(req.body ?? {});
    const existing = await db(res).tag.findUnique({
      where: { id: req.params.id },
      select: { id: true, slug: true },
    });
    if (!existing) {
      res.status(404).json({ error: 'Tag not found.' });
      return;
    }
    const slug = input.slug?.trim() ? slugify(input.slug) : existing.slug;
    if (slug !== existing.slug) {
      const clash = await db(res).tag.findUnique({ where: { slug }, select: { id: true } });
      if (clash && clash.id !== existing.id) {
        res.status(409).json({ error: `A tag with the slug "${slug}" already exists.` });
        return;
      }
    }
    const tag = await db(res).tag.update({
      where: { id: existing.id },
      data: { name: input.name, slug },
    });
    res.json({ tag });
  }),
);

adminRouter.delete(
  '/tags/:id',
  asyncHandler(async (req, res) => {
    const existing = await db(res).tag.findUnique({
      where: { id: req.params.id },
      select: { id: true },
    });
    if (!existing) {
      res.status(404).json({ error: 'Tag not found.' });
      return;
    }
    await db(res).tag.delete({ where: { id: existing.id } });
    res.json({ ok: true });
  }),
);

// ---------------------------------------------------------------------------
// Appointments
// ---------------------------------------------------------------------------

adminRouter.get(
  '/appointments',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req, 20);
    const status = typeof req.query.status === 'string' ? req.query.status.trim().toUpperCase() : '';
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';

    const where: Record<string, unknown> = {};
    if (['NEW', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].includes(status)) where.status = status;
    if (search) {
      where.OR = [
        { ownerName: { contains: search, mode: 'insensitive' } },
        { petName: { contains: search, mode: 'insensitive' } },
        { phone: { contains: search } },
      ];
    }

    const [appointments, total] = await Promise.all([
      db(res).appointment.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      db(res).appointment.count({ where }),
    ]);
    res.json({ appointments, pagination: paginationMeta(page, limit, total) });
  }),
);

const appointmentPatchSchema = z.object({
  status: z.enum(['NEW', 'CONFIRMED', 'COMPLETED', 'CANCELLED']),
});

adminRouter.patch(
  '/appointments/:id',
  asyncHandler(async (req, res) => {
    const { status } = appointmentPatchSchema.parse(req.body ?? {});
    const existing = await db(res).appointment.findUnique({
      where: { id: req.params.id },
      select: { id: true },
    });
    if (!existing) {
      res.status(404).json({ error: 'Appointment not found.' });
      return;
    }
    const appointment = await db(res).appointment.update({
      where: { id: existing.id },
      data: { status },
    });
    res.json({ appointment });
  }),
);

// ---------------------------------------------------------------------------
// Media records
// ---------------------------------------------------------------------------

adminRouter.get(
  '/media',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req, 30);
    const [media, total] = await Promise.all([
      db(res).media.findMany({ orderBy: { createdAt: 'desc' }, skip, take: limit }),
      db(res).media.count(),
    ]);
    res.json({ media, pagination: paginationMeta(page, limit, total) });
  }),
);

const mediaSchema = z.object({
  url: z.string().trim().url('A valid media URL is required.'),
  publicId: z.string().trim().min(1, 'publicId is required.').max(300),
  alt: optionalText(300),
  width: z.number().int().positive().max(20_000).optional().nullable(),
  height: z.number().int().positive().max(20_000).optional().nullable(),
  format: optionalText(30),
});

adminRouter.post(
  '/media',
  asyncHandler(async (req, res) => {
    const input = mediaSchema.parse(req.body ?? {});
    const media = await db(res).media.upsert({
      where: { publicId: input.publicId },
      update: {
        url: input.url,
        alt: input.alt,
        width: input.width ?? null,
        height: input.height ?? null,
        format: input.format,
      },
      create: {
        url: input.url,
        publicId: input.publicId,
        alt: input.alt,
        width: input.width ?? null,
        height: input.height ?? null,
        format: input.format,
        uploadedById: req.user!.id,
      },
    });
    res.status(201).json({ media });
  }),
);

adminRouter.delete(
  '/media/:id',
  asyncHandler(async (req, res) => {
    const existing = await db(res).media.findUnique({
      where: { id: req.params.id },
      select: { id: true, publicId: true },
    });
    if (!existing) {
      res.status(404).json({ error: 'Media not found.' });
      return;
    }
    await db(res).media.delete({ where: { id: existing.id } });

    // Best-effort Cloudinary cleanup; the DB record is already gone.
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
    const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
    const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
    if (cloudName && apiKey && apiSecret) {
      try {
        const { v2: cloudinary } = await import('cloudinary');
        cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret });
        await cloudinary.uploader.destroy(existing.publicId);
      } catch (err) {
        console.error('[media] Cloudinary destroy failed (record already deleted):', err);
      }
    }
    res.json({ ok: true });
  }),
);

// ---------------------------------------------------------------------------
// Stats
// ---------------------------------------------------------------------------

adminRouter.get(
  '/stats',
  asyncHandler(async (_req, res) => {
    const prisma = db(res);
    const [
      totalPosts,
      publishedPosts,
      draftPosts,
      categories,
      tags,
      totalAppointments,
      newAppointments,
      media,
    ] = await Promise.all([
      prisma.post.count(),
      prisma.post.count({ where: { status: 'PUBLISHED' } }),
      prisma.post.count({ where: { status: 'DRAFT' } }),
      prisma.category.count(),
      prisma.tag.count(),
      prisma.appointment.count(),
      prisma.appointment.count({ where: { status: 'NEW' } }),
      prisma.media.count(),
    ]);
    res.json({
      stats: {
        posts: { total: totalPosts, published: publishedPosts, draft: draftPosts },
        categories,
        tags,
        appointments: { total: totalAppointments, new: newAppointments },
        media,
      },
    });
  }),
);

// Re-exported for future user-management routes (admin-only).
export { requireAdmin };
