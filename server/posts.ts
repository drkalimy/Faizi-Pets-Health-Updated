import { renderMarkdown } from './seo.js';
import { slugify } from './utils.js';
import type { Db } from './db.js';

/** Prisma include for a fully-hydrated post (author name only — never hash). */
export const postInclude = {
  author: { select: { id: true, name: true } },
  category: { select: { id: true, name: true, slug: true, description: true } },
  tags: { select: { id: true, name: true, slug: true }, orderBy: { name: 'asc' as const } },
};

/** List view: everything except the (potentially large) markdown body. */
export const postListSelect = {
  id: true,
  title: true,
  slug: true,
  excerpt: true,
  featuredImage: true,
  featuredImageAlt: true,
  status: true,
  seoTitle: true,
  seoDescription: true,
  canonicalUrl: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  author: { select: { id: true, name: true } },
  category: { select: { id: true, name: true, slug: true, description: true } },
  tags: { select: { id: true, name: true, slug: true }, orderBy: { name: 'asc' as const } },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function serializePost(post: any, opts: { withContentHtml?: boolean } = {}) {
  if (!post) return post;
  const { author, ...rest } = post;
  return {
    ...rest,
    author: author ? { id: author.id, name: author.name } : null,
    ...(opts.withContentHtml && typeof post.content === 'string'
      ? { contentHtml: renderMarkdown(post.content) }
      : {}),
  };
}

/** Find a free slug, appending -2, -3, … on collision. */
export async function uniquePostSlug(
  db: Db,
  desired: string,
  excludePostId?: string,
): Promise<string> {
  const base = slugify(desired);
  let candidate = base;
  let suffix = 2;
  for (;;) {
    const existing = await db.post.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });
    if (!existing || existing.id === excludePostId) return candidate;
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
}

/**
 * Resolve tag references from an admin payload: existing `tagIds` plus
 * free-text `tags` (names, upserted by slug). Returns ids to `set`.
 */
export async function resolveTagIds(
  db: Db,
  tagIds: string[] | undefined,
  tagNames: string[] | undefined,
): Promise<string[] | undefined> {
  if (tagIds === undefined && tagNames === undefined) return undefined;
  const ids = new Set<string>(tagIds ?? []);
  for (const rawName of tagNames ?? []) {
    const name = rawName.trim();
    if (!name) continue;
    const tag = await db.tag.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: { name, slug: slugify(name) },
      select: { id: true },
    });
    ids.add(tag.id);
  }
  return [...ids];
}
