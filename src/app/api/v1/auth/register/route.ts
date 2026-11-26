import type { NextRequest } from "next/server";

import { runRoute } from "@/server/http/express";
import { authLimiter } from "@/server/middlewares/rateLimiter.middleware";
import { validate } from "@/server/middlewares/validate.middleware";
import { authController } from "@/server/modules/auth/auth.controller";
import { registerSchema } from "@/server/modules/auth/auth.validation";

export const POST = (req: NextRequest) =>
  runRoute(req, {}, [authLimiter, validate(registerSchema), authController.register]);
