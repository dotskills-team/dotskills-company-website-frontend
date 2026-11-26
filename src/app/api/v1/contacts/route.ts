import type { NextRequest } from "next/server";

import { runRoute } from "@/server/http/express";
import { requireAdmin } from "@/server/middlewares/admin.middleware";
import { requireAuth } from "@/server/middlewares/auth.middleware";
import { contactLimiter } from "@/server/middlewares/rateLimiter.middleware";
import { createContact, listContacts } from "@/server/modules/contact/contact.controller";

export const POST = (req: NextRequest) => runRoute(req, {}, [contactLimiter, createContact]);

export const GET = (req: NextRequest) => runRoute(req, {}, [requireAuth, requireAdmin, listContacts]);
