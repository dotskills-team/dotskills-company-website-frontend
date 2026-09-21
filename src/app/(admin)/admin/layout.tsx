"use client";

import { Menu } from "lucide-react";
import { useState } from "react";

import AdminSidebar from "@/components/admin/admin-sidebar.js";
import AdminGuard from "@/components/admin/admin-guard.js";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({
  children,
}: AdminLayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] =
    useState(false);

  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-slate-50">
        <AdminSidebar
          mobileOpen={mobileSidebarOpen}
          onMobileClose={() =>
            setMobileSidebarOpen(false)
          }
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <main className="flex-1">
            {children}
          </main>
        </div>
      </div>
    </AdminGuard>
  );
}