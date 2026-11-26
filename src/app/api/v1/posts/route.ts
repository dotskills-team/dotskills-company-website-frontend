import type { NextRequest } from "next/server";

import { runRoute } from "@/server/http/express";
import { requireAdmin } from "@/server/middlewares/admin.middleware";
import { optionalAuth, requireAuth } from "@/server/middlewares/auth.middleware";
import { writeLimiter } from "@/server/middlewares/rateLimiter.middleware";
import { validate } from "@/server/middlewares/validate.middleware";
import { blogController } from "@/server/modules/blogs/blog.controller";
import { createBlogPostSchema, listBlogPostsSchema } from "@/server/modules/blogs/blog.validation";

export const GET = (req: NextRequest) =>
  runRoute(req, {}, [optionalAuth, validate(listBlogPostsSchema), blogController.list]);

export const POST = (req: NextRequest) =>
  runRoute(req, {}, [requireAuth, requireAdmin, writeLimiter, validate(createBlogPostSchema), blogController.create]);
