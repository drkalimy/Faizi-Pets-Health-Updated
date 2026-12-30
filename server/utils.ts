import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { getDb, isDbConfigured, type Db } from './db.js';

export const SITE_URL = (process.env.SITE_URL || 'https://www.faizipets.com').replace(/\/+$/, '');
export const CLINIC_NAME = 'Faizi Pets Health Clinic';
export const WHATSAPP_NUMBER = '923397111786';

/** URL-safe slug: lowercase, ASCII-folded, hyphen-separated. */
export function slugify(input: string): string {
  const slug = input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '') // strip diacritics
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')
    .slice(0, 120)
    .replace(/-+$/g, '');
  return slug || 'post';
}

export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const escapeXml = escapeHtml;

/** Wrap an async route handler so rejections reach the error middleware. */
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>,
): RequestHandler {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
}

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function dbUnavailableBody() {
  return {
    error: 'Database is not configured on the server yet. Please try again later.',
    dbConfigured: false,
  };
}

/**
 * Middleware for routes that cannot work without a database.
 * Attaches the client as `res.locals.db`.
 */
export const requireDb: RequestHandler = async (_req, res, next) => {
  const db = await getDb();
  if (!db) {
    res.status(503).json(dbUnavailableBody());
    return;
  }
  res.locals.db = db as Db;
  next();
};

export function parsePagination(req: Request, defaultLimit = 12, maxLimit = 100) {
  const page = Math.max(1, Number.parseInt(String(req.query.page ?? '1'), 10) || 1);
  const rawLimit = Number.parseInt(String(req.query.limit ?? String(defaultLimit)), 10) || defaultLimit;
  const limit = Math.min(maxLimit, Math.max(1, rawLimit));
  return { page, limit, skip: (page - 1) * limit };
}

export function paginationMeta(page: number, limit: number, total: number) {
  return { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) };
}

/** Empty-string / undefined -> null, for optional URL/text fields. */
export function nullIfEmpty(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export { isDbConfigured };
