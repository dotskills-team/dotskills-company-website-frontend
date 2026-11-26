import type { NextRequest } from "next/server";

import { runRoute } from "@/server/http/express";
import { requireAuth } from "@/server/middlewares/auth.middleware";
import { authController } from "@/server/modules/auth/auth.controller";

export const GET = (req: NextRequest) => runRoute(req, {}, [requireAuth, authController.getMe]);
