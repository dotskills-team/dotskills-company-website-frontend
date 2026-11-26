/**
 * Server-side data access for pages (no HTTP round-trip).
 * Runs the same middleware + controller chain as the public API routes, so
 * pages get exactly the same JSON shape the API would return.
 */
import "server-only";

import { NextRequest } from "next/server";

import { runRoute, type RequestHandler } from "./http/express";
import { validate } from "./middlewares/validate.middleware";
import { blogController } from "./modules/blogs/blog.controller";
import { getBlogPostBySlugSchema, listBlogPostsSchema } from "./modules/blogs/blog.validation";

async function call<T>(
  path: string,
  params: Record<string, string>,
  handlers: RequestHandler[],
): Promise<{ ok: boolean; status: number; json: T | null }> {
  const req = new NextRequest(new URL(path, "http://internal.local"));
  const res = await runRoute(req, params, handlers);
  const json = res.status === 204 ? null : ((await res.json().catch(() => null)) as T | null);
  return { ok: res.ok, status: res.status, json };
}

/** Same as GET /api/v1/posts?<query> */
export const listPosts = <T>(query: Record<string, string>) =>
  call<T>(`/api/v1/posts?${new URLSearchParams(query)}`, {}, [
    validate(listBlogPostsSchema),
    blogController.list,
  ]);

/** Same as GET /api/v1/posts/slug/:slug */
export const getPostBySlugInternal = <T>(slug: string) =>
  call<T>(`/api/v1/posts/slug/${encodeURIComponent(slug)}`, { slug }, [
    validate(getBlogPostBySlugSchema),
    blogController.getBySlug,
  ]);
