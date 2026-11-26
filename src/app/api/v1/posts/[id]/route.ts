import type { NextRequest } from "next/server";

import { paramsOf, runRoute } from "@/server/http/express";
import { requireAdmin } from "@/server/middlewares/admin.middleware";
import { optionalAuth, requireAuth } from "@/server/middlewares/auth.middleware";
import { writeLimiter } from "@/server/middlewares/rateLimiter.middleware";
import { validate } from "@/server/middlewares/validate.middleware";
import { blogController } from "@/server/modules/blogs/blog.controller";
import {
  deleteBlogPostSchema,
  getBlogPostSchema,
  updateBlogPostSchema,
} from "@/server/modules/blogs/blog.validation";

type Ctx = RouteContext<"/api/v1/posts/[id]">;

export const GET = async (req: NextRequest, ctx: Ctx) =>
  runRoute(req, await paramsOf(ctx), [optionalAuth, validate(getBlogPostSchema), blogController.getById]);

export const PATCH = async (req: NextRequest, ctx: Ctx) =>
  runRoute(req, await paramsOf(ctx), [
    requireAuth,
    requireAdmin,
    writeLimiter,
    validate(updateBlogPostSchema),
    blogController.update,
  ]);

export const DELETE = async (req: NextRequest, ctx: Ctx) =>
  runRoute(req, await paramsOf(ctx), [
    requireAuth,
    requireAdmin,
    writeLimiter,
    validate(deleteBlogPostSchema),
    blogController.remove,
  ]);
