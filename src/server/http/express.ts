/**
 * Minimal Express-compatible layer for Next.js Route Handlers.
 *
 * The old Express backend's controllers and middlewares are reused almost
 * unchanged: they still receive (req, res, next). `runRoute` builds those
 * objects from a Web `Request`, runs the handler chain, and turns the result
 * into a Web `Response`.
 */
import "server-only";

import { NextResponse, type NextRequest } from "next/server";

import { connectDatabase } from "../config/database";
import { errorHandler } from "../middlewares/Error.middleware";

/* ------------------------------------------------------------------ types */

export interface UploadedFile {
  fieldname: string;
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

export interface CookieOptions {
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: "lax" | "strict" | "none" | boolean;
  path?: string;
  maxAge?: number; // milliseconds (Express semantics)
  domain?: string;
  expires?: Date;
}

export interface Request {
  method: string;
  originalUrl: string;
  headers: Record<string, string | undefined>;
  body: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  params: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  query: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  cookies: Record<string, string | undefined>;
  ip?: string | undefined;
  file?: UploadedFile;
  user?: { userId: string; role: "user" | "admin" };
  get(name: string): string | undefined;
}

export interface Response {
  statusCode: number;
  headersSent: boolean;
  status(code: number): Response;
  json(body: unknown): Response;
  send(body?: unknown): Response;
  cookie(name: string, value: string, options?: CookieOptions): Response;
  clearCookie(name: string, options?: CookieOptions): Response;
}

export type NextFunction = (err?: unknown) => void;
export type RequestHandler = (req: Request, res: Response, next: NextFunction) => unknown;
export type ErrorRequestHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => unknown;

/* ---------------------------------------------------------- req / res */

interface PendingCookie {
  name: string;
  value: string;
  options: CookieOptions;
}

function createResponse() {
  const cookies: PendingCookie[] = [];
  const state: { status: number; body: unknown; sent: boolean; isJson: boolean } = {
    status: 200,
    body: undefined,
    sent: false,
    isJson: false,
  };

  const res: Response = {
    get statusCode() {
      return state.status;
    },
    set statusCode(v: number) {
      state.status = v;
    },
    get headersSent() {
      return state.sent;
    },
    status(code) {
      state.status = code;
      return res;
    },
    json(body) {
      state.body = body;
      state.isJson = true;
      state.sent = true;
      return res;
    },
    send(body) {
      state.body = body;
      state.sent = true;
      return res;
    },
    cookie(name, value, options = {}) {
      cookies.push({ name, value, options });
      return res;
    },
    clearCookie(name, options = {}) {
      cookies.push({ name, value: "", options: { ...options, maxAge: 0, expires: new Date(0) } });
      return res;
    },
  };

  return { res, state, cookies };
}

async function readBody(request: NextRequest): Promise<{ body: unknown; file?: UploadedFile | undefined }> {
  if (request.method === "GET" || request.method === "HEAD") return { body: {} };
  const type = request.headers.get("content-type") ?? "";

  if (type.includes("multipart/form-data")) {
    const form = await request.formData();
    const body: Record<string, unknown> = {};
    let file: UploadedFile | undefined;
    for (const [key, value] of form.entries()) {
      if (typeof value === "string") body[key] = value;
      else if (!file) {
        file = {
          fieldname: key,
          originalname: value.name,
          mimetype: value.type,
          size: value.size,
          buffer: Buffer.from(await value.arrayBuffer()),
        };
      }
    }
    return { body, file };
  }

  const text = await request.text();
  if (!text) return { body: {} };
  try {
    return { body: JSON.parse(text) };
  } catch {
    const err = new SyntaxError("Malformed JSON body") as SyntaxError & { body: string };
    err.body = text;
    throw err;
  }
}

function clientIp(request: NextRequest): string | undefined {
  const fwd = request.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || undefined;
}

/* ---------------------------------------------------------------- run */

/**
 * Runs an Express-style handler chain for a Next.js Route Handler.
 * @param handlers middlewares followed by the controller, in order
 */
export async function runRoute(
  request: NextRequest,
  params: Record<string, string> = {},
  handlers: RequestHandler[],
): Promise<globalThis.Response> {
  const { res, state, cookies } = createResponse();
  const url = new URL(request.url);
  const headers: Record<string, string | undefined> = {};
  request.headers.forEach((v, k) => {
    headers[k.toLowerCase()] = v;
  });
  const cookieMap: Record<string, string | undefined> = {};
  request.cookies.getAll().forEach((c) => {
    cookieMap[c.name] = c.value;
  });

  const req: Request = {
    method: request.method,
    originalUrl: url.pathname + url.search,
    headers,
    body: {},
    params,
    query: Object.fromEntries(url.searchParams.entries()),
    cookies: cookieMap,
    ip: clientIp(request),
    get: (name) => headers[name.toLowerCase()],
  };

  let failure: unknown;
  try {
    await connectDatabase();
    const parsed = await readBody(request);
    req.body = parsed.body;
    if (parsed.file) req.file = parsed.file;

    for (const handler of handlers) {
      let nextCalled = false;
      let nextErr: unknown;
      await handler(req, res, (err?: unknown) => {
        nextCalled = true;
        nextErr = err;
      });
      if (nextErr !== undefined) throw nextErr;
      if (state.sent || !nextCalled) break;
    }
  } catch (err) {
    failure = err;
  }

  if (failure !== undefined) {
    await errorHandler(failure, req, res, () => undefined);
  }

  const response = state.isJson
    ? NextResponse.json(state.body, { status: state.status })
    : new NextResponse(
        state.body === undefined || state.status === 204 ? null : String(state.body),
        { status: state.status },
      );

  for (const { name, value, options } of cookies) {
    response.cookies.set({
      name,
      value,
      httpOnly: options.httpOnly,
      secure: options.secure,
      sameSite:
        options.sameSite === true ? "strict" : options.sameSite === false ? undefined : options.sameSite,
      path: options.path,
      domain: options.domain,
      ...(options.maxAge !== undefined && { maxAge: Math.floor(options.maxAge / 1000) }),
      ...(options.expires && { expires: options.expires }),
    });
  }

  return response;
}

/** Route context helper: awaits Next's async params. */
export async function paramsOf(ctx: { params: Promise<Record<string, string | string[]>> }) {
  const raw = await ctx.params;
  return Object.fromEntries(
    Object.entries(raw).map(([k, v]) => [k, Array.isArray(v) ? v.join("/") : v]),
  ) as Record<string, string>;
}
