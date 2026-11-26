import type { RequestHandler } from '@/server/http/express';
import { ApiError } from '../utils/ApiError';

const isProd = process.env.NODE_ENV === 'production';

/**
 * Simple in-memory fixed-window limiter (replaces express-rate-limit).
 * Note: on serverless hosting each instance keeps its own counters, so this is
 * best-effort protection. Use a shared store (e.g. Upstash Redis) for strict limits.
 */
const createLimiter = (
  windowMs: number,
  limit: number,
  message: string,
  skipSuccessfulRequests = false,
): RequestHandler => {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip ?? 'unknown';
    let entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(key, entry);
    }
    if (entry.count >= limit) {
      return next(ApiError.tooManyRequests(message));
    }
    entry.count += 1;

    // Refund the hit when the request succeeds (e.g. successful login).
    if (skipSuccessfulRequests) {
      const original = res.json.bind(res);
      res.json = (body: unknown) => {
        if (res.statusCode < 400 && entry) entry.count = Math.max(0, entry.count - 1);
        return original(body);
      };
    }

    if (hits.size > 10_000) {
      for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
    }
    return next();
  };
};

export const apiLimiter = createLimiter(15 * 60 * 1000, 100, 'Too many requests, please try again later.');

export const writeLimiter = createLimiter(60 * 1000, 20, 'Too many write requests, please slow down.');

/** Brute-force protection for login / register only. */
export const authLimiter = createLimiter(
  15 * 60 * 1000,
  isProd ? 10 : 200,
  'Too many authentication attempts, please try again later.',
  true,
);

/** Refresh runs on every page load, so it needs a higher limit. */
export const refreshLimiter = createLimiter(
  15 * 60 * 1000,
  isProd ? 100 : 1000,
  'Too many refresh requests, please try again later.',
);

/** Spam protection for the public contact form: 5 per IP per 15 min. */
export const contactLimiter = createLimiter(
  15 * 60 * 1000,
  5,
  'Too many requests. Please try again later.',
);
