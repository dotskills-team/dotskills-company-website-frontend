
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  BriefcaseBusiness,
  Users,
  MessageSquareQuote,
  FileText,
  Images,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

import { useAuth } from "@/providers/auth-provider";

const navigationItems = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Blogs",
    href: "/admin/blogs",
    icon: FolderKanban,
  },
  // {
  //   label: "Services",
  //   href: "/admin/services",
  //   icon: BriefcaseBusiness,
  // },
  // {
  //   label: "Team",
  //   href: "/admin/team",
  //   icon: Users,
  // },
  // {
  //   label: "Testimonials",
  //   href: "/admin/testimonials",
  //   icon: MessageSquareQuote,
  // },
  // {
  //   label: "Pages",
  //   href: "/admin/pages",
  //   icon: FileText,
  // },
  // {
  //   label: "Media",
  //   href: "/admin/media",
  //   icon: Images,
  // },
  // {
  //   label: "Settings",
  //   href: "/admin/settings",
  //   icon: Settings,
  // },
];

interface AdminSidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function AdminSidebar({
  mobileOpen = false,
  onMobileClose,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (href: string): boolean => {
    if (href === "/admin") {
      return pathname === "/admin";
    }

    return pathname.startsWith(href);
  };

  const handleMobileClose = (): void => {
    onMobileClose?.();
  };

  const getUserInitials = (name: string): string => {
    return name
      .trim()
      .split(/\s+/)
      .map((part: string) => part[0] ?? "")
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={handleMobileClose}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col
          border-r border-slate-200 bg-white
          transition-all duration-200
          lg:static lg:z-auto
          ${collapsed ? "w-[76px]" : "w-[260px]"}
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* Brand */}
        <div className="flex h-16 shrink-0 items-center border-b border-slate-200 px-4">
          <Link
            href="/admin"
            {...(onMobileClose
              ? { onClick: handleMobileClose }
              : {})}
            className="flex min-w-0 items-center gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
              DS
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  DotSkills
                </p>

                <p className="truncate text-xs text-slate-500">
                  Admin Panel
                </p>
              </div>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-5">
          <p
            className={`
              mb-3 px-3 text-[11px] font-semibold uppercase
              tracking-wider text-slate-400
              ${collapsed ? "text-center" : ""}
            `}
          >
            {collapsed ? "•••" : "Management"}
          </p>

          <div className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  {...(onMobileClose
                    ? { onClick: handleMobileClose }
                    : {})}
                  title={collapsed ? item.label : undefined}
                  className={`
                    group flex items-center gap-3 rounded-lg px-3 py-2.5
                    text-sm font-medium transition-colors
                    ${
                      active
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }
                    ${collapsed ? "justify-center" : ""}
                  `}
                >
                  <Icon
                    className={`
                      h-[18px] w-[18px] shrink-0
                      ${
                        active
                          ? "text-blue-600"
                          : "text-slate-400 group-hover:text-slate-600"
                      }
                    `}
                  />

                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User */}
        <div className="border-t border-slate-200 p-3">
          {!collapsed && user && (
            <div className="mb-2 flex items-center gap-3 rounded-lg bg-slate-50 px-3 py-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">
                {getUserInitials(user.name)}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-900">
                  {user.name}
                </p>

                <p className="truncate text-xs text-slate-500">
                  {user.email}
                </p>
              </div>
            </div>
          )}

          {/* Logout */}
          <button
            type="button"
            onClick={() => void logout()}
            title={collapsed ? "Logout" : undefined}
            className={`
              flex w-full items-center gap-3 rounded-lg px-3 py-2.5
              text-sm font-medium text-slate-600
              transition-colors hover:bg-red-50 hover:text-red-600
              ${collapsed ? "justify-center" : ""}
            `}
          >
            <LogOut className="h-[18px] w-[18px] shrink-0" />

            {!collapsed && <span>Logout</span>}
          </button>

          {/* Collapse */}
          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            className="
              mt-2 hidden w-full items-center justify-center gap-2
              rounded-lg border border-slate-200 px-3 py-2
              text-xs font-medium text-slate-500
              transition-colors hover:bg-slate-50 hover:text-slate-700
              lg:flex
            "
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span>Collapse sidebar</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}

