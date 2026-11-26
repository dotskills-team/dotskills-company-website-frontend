import type { NextRequest } from "next/server";

import { runRoute } from "@/server/http/express";
import { requireAdmin } from "@/server/middlewares/admin.middleware";
import { requireAuth } from "@/server/middlewares/auth.middleware";
import { writeLimiter } from "@/server/middlewares/rateLimiter.middleware";
import { uploadImage } from "@/server/middlewares/upload.middleware";
import { mediaController } from "@/server/modules/media/media.controller";

export const POST = (req: NextRequest) =>
  runRoute(req, {}, [requireAuth, requireAdmin, writeLimiter, uploadImage.single("image"), mediaController.uploadBlogImage]);
