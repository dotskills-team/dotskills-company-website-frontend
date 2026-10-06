import type { Metadata } from "next";

import { AdminContactList } from "@/components/contact/AdminContactList";

export const metadata: Metadata = { title: "Contact messages" };

export default function AdminContactsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Contact messages</h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Project inquiries submitted from the website contact form.
        </p>
      </div>

      <AdminContactList />
    </div>
    </main>
  );
}