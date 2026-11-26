import type { NextRequest } from "next/server";

import { paramsOf, runRoute } from "@/server/http/express";
import { validate } from "@/server/middlewares/validate.middleware";
import { blogController } from "@/server/modules/blogs/blog.controller";
import { getBlogPostBySlugSchema } from "@/server/modules/blogs/blog.validation";

export const GET = async (req: NextRequest, ctx: RouteContext<"/api/v1/posts/slug/[slug]">) =>
  runRoute(req, await paramsOf(ctx), [validate(getBlogPostBySlugSchema), blogController.getBySlug]);
