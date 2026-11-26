import type { NextRequest } from "next/server";

import { paramsOf, runRoute } from "@/server/http/express";
import { requireAdmin } from "@/server/middlewares/admin.middleware";
import { requireAuth } from "@/server/middlewares/auth.middleware";
import { writeLimiter } from "@/server/middlewares/rateLimiter.middleware";
import { updateContactStatus } from "@/server/modules/contact/contact.controller";

export const PATCH = async (req: NextRequest, ctx: RouteContext<"/api/v1/contacts/[id]/status">) =>
  runRoute(req, await paramsOf(ctx), [requireAuth, requireAdmin, writeLimiter, updateContactStatus]);
