"use client";

import { Menu } from "lucide-react";
import { useState } from "react";

import AdminSidebar from "@/components/admin/admin-sidebar.js";
import AdminGuard from "@/components/admin/admin-guard.js";
import { useAuth } from "../../../providers/auth-provider.js";

 
interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({
  children,
}: AdminLayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] =
    useState(false);
 const {
    user,
   
    logout,
  } = useAuth();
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
              <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div>
          
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-slate-900">
                {user?.name}
              </p>

              <p className="text-xs text-slate-500">
                {user?.email}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void logout()}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
            {children}
          </main>
        </div>
      </div>
    </AdminGuard>
  );
}