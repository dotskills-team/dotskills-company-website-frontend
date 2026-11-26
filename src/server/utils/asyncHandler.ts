import type { Request, Response, NextFunction, RequestHandler } from '@/server/http/express';

export const asyncHandler =
  (
    fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
  ): RequestHandler =>
  (req, res, next) => {
    // Returned so the Next.js route runner can await the handler.
    return Promise.resolve(fn(req, res, next)).catch(next);
  };