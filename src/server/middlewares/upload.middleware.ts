import type { RequestHandler } from '@/server/http/express';
import { ApiError } from '../utils/ApiError';

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

/** Replaces multer: the file is already parsed from multipart form data. */
export const uploadImage = {
  single:
    (field: string): RequestHandler =>
    (req, _res, next) => {
      const file = req.file;
      if (!file) return next();
      if (file.fieldname !== field) {
        return next(ApiError.badRequest(`Unexpected file field '${file.fieldname}'`));
      }
      if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
        return next(ApiError.badRequest('Only JPEG, PNG, WEBP and GIF images are allowed'));
      }
      if (file.size > MAX_FILE_SIZE) {
        return next(new ApiError(413, 'File is too large (max 5MB)', { code: 'FILE_TOO_LARGE' }));
      }
      return next();
    },
};
