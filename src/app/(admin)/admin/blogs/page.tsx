
import type { Metadata } from "next";
import Link from "next/link";

import { AdminBlogList } from "@/components/admin/blogs/AdminBlogList";
import { AdminPageHeader } from "@/components/admin/adminPageheader";

export const metadata: Metadata = {
  title: "Manage Blog — Admin",
  robots: { index: false, follow: false },
};

export default function AdminBlogPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Blog posts"
        description="Create, edit and manage all published articles."
        action={
          <Link href="/admin/blogs/new" className="ui-btn ui-btn-primary">
            + New post
          </Link>
        }
      />

      <AdminBlogList />
    </main>
  );
}
