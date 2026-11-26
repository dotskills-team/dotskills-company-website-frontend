import type { NextRequest } from "next/server";

import { runRoute } from "@/server/http/express";
import { refreshLimiter } from "@/server/middlewares/rateLimiter.middleware";
import { authController } from "@/server/modules/auth/auth.controller";

export const POST = (req: NextRequest) => runRoute(req, {}, [refreshLimiter, authController.refresh]);
