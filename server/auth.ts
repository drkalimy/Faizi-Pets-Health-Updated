import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

export type Role = 'ADMIN' | 'EDITOR';

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: Role;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: SessionUser;
    }
  }
}

export const SESSION_COOKIE = 'faizi_session';
const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

let ephemeralSecret: string | null = null;
let warnedSecret = false;

/**
 * HMAC secret for session cookies. In production AUTH_SECRET is required
 * (fail closed); in development an ephemeral per-process secret is used so
 * local login works out of the box (sessions reset on restart).
 */
function getSecret(): string | null {
  const fromEnv = process.env.AUTH_SECRET?.trim();
  if (fromEnv) return fromEnv;
  if (process.env.NODE_ENV === 'production') {
    if (!warnedSecret) {
      warnedSecret = true;
      console.error('[auth] AUTH_SECRET is not set — login is disabled in production.');
    }
    return null;
  }
  if (!ephemeralSecret) {
    ephemeralSecret = crypto.randomBytes(32).toString('hex');
    console.warn('[auth] AUTH_SECRET not set — using an ephemeral dev secret.');
  }
  return ephemeralSecret;
}

export function isAuthConfigured(): boolean {
  return getSecret() !== null;
}

interface SessionPayload extends SessionUser {
  exp: number;
}

function sign(payloadB64: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');
}

export function createSessionToken(user: SessionUser): string | null {
  const secret = getSecret();
  if (!secret) return null;
  const payload: SessionPayload = {
    ...user,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  return `${payloadB64}.${sign(payloadB64, secret)}`;
}

export function verifySessionToken(token: string | undefined): SessionUser | null {
  if (!token) return null;
  const secret = getSecret();
  if (!secret) return null;
  const [payloadB64, signature] = token.split('.');
  if (!payloadB64 || !signature) return null;

  const expected = Buffer.from(sign(payloadB64, secret));
  const provided = Buffer.from(signature);
  if (expected.length !== provided.length || !crypto.timingSafeEqual(expected, provided)) {
    return null;
  }
  try {
    const payload = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8'),
    ) as SessionPayload;
    if (!payload.id || !payload.email || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return {
      id: payload.id,
      email: payload.email,
      name: payload.name,
      role: payload.role === 'ADMIN' ? 'ADMIN' : 'EDITOR',
    };
  } catch {
    return null;
  }
}

export function setSessionCookie(res: Response, token: string): void {
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_TTL_SECONDS * 1000,
  });
}

export function clearSessionCookie(res: Response): void {
  res.clearCookie(SESSION_COOKIE, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  });
}

export function sessionUserFromRequest(req: Request): SessionUser | null {
  const fromParser = (req as Request & { cookies?: Record<string, string> }).cookies?.[
    SESSION_COOKIE
  ];
  if (fromParser) return verifySessionToken(fromParser);
  // Fallback: parse the raw Cookie header (in case cookie-parser is absent).
  const header = req.headers.cookie;
  if (!header) return null;
  for (const part of header.split(';')) {
    const [name, ...rest] = part.trim().split('=');
    if (name === SESSION_COOKIE) {
      return verifySessionToken(decodeURIComponent(rest.join('=')));
    }
  }
  return null;
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const user = sessionUserFromRequest(req);
  if (!user) {
    res.status(401).json({ error: 'You must be signed in to do that.' });
    return;
  }
  req.user = user;
  next();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({ error: 'You must be signed in to do that.' });
    return;
  }
  if (req.user.role !== 'ADMIN') {
    res.status(403).json({ error: 'Admin access is required.' });
    return;
  }
  next();
}
