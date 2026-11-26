import type { RequestHandler } from '@/server/http/express';

import { ApiError } from '../utils/ApiError';
import { verifyAccessToken } from '../utils/jwt';

export interface AuthUser {
  userId: string;
  role: 'user' | 'admin';
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

/** Kept for backward compatibility: `req.user` now exists on every Request. */
export type { Request as AuthenticatedRequest } from '@/server/http/express';

export const requireAuth: RequestHandler = (req, _res, next) => {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');

  if (scheme !== 'Bearer' || !token) {
    return next(ApiError.unauthorized('Authentication required'));
  }

  let payload: AuthUser;

  try {
    payload = verifyAccessToken(token);
  } catch {
    return next(ApiError.unauthorized('Invalid or expired access token'));
  }

  req.user = { userId: payload.userId, role: payload.role };
  return next();
};

/**
 * Attaches `req.user` when a VALID token is sent. Never rejects:
 * missing / invalid / expired tokens are simply treated as anonymous.
 */
export const optionalAuth: RequestHandler = (req, _res, next) => {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');

  if (scheme === 'Bearer' && token) {
    try {
      const payload = verifyAccessToken(token);
      req.user = { userId: payload.userId, role: payload.role };
    } catch {
      // invalid / expired token => anonymous
    }
  }

  return next();
};