
"use client";

import { useAuth } from "../../../providers/auth-provider.js";

// import { useAuth } from "@/providers/auth-provider";

export default function AdminDashboardPage() {
  const {
    user,
    isAuthenticated,
    isLoading,
    logout,
  } = useAuth();

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-sm text-slate-500">
          Loading dashboard...
        </div>
      </main>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="text-xl font-semibold text-slate-900">
            Authentication Required
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Please login to access the admin dashboard.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div>
            <h1 className="text-lg font-semibold text-slate-900">
              DotSkills Admin
            </h1>

            <p className="text-xs text-slate-500">
              Website Management System
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-slate-900">
                {user.name}
              </p>

              <p className="text-xs text-slate-500">
                {user.email}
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

      {/* Dashboard */}
      <section className="mx-auto max-w-7xl px-6 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">
            Admin Dashboard
          </p>

          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Welcome back, {user.name}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Manage your company website content, services, projects,
            team members and other website information.
          </p>
        </div>

        {/* Overview Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardCard
            title="Projects"
            value="0"
            description="Published projects"
          />

          <DashboardCard
            title="Services"
            value="0"
            description="Available services"
          />

          <DashboardCard
            title="Team Members"
            value="0"
            description="Active members"
          />

          <DashboardCard
            title="Messages"
            value="0"
            description="New inquiries"
          />
        </div>

        {/* Management */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-slate-900">
            Website Management
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Manage the main content of your company website.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <ManagementCard
              title="Projects"
              description="Create and manage company projects."
              href="/admin/projects"
            />

            <ManagementCard
              title="Services"
              description="Manage your services and offerings."
              href="/admin/services"
            />

            <ManagementCard
              title="Team"
              description="Manage team members and profiles."
              href="/admin/team"
            />

            <ManagementCard
              title="Testimonials"
              description="Manage customer testimonials."
              href="/admin/testimonials"
            />

            <ManagementCard
              title="Pages"
              description="Manage website pages and content."
              href="/admin/pages"
            />

            <ManagementCard
              title="Media"
              description="Manage images and other media assets."
              href="/admin/media"
            />
          </div>
        </div>

        {/* Account */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-slate-900">
            Account Information
          </h3>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <InfoItem
              label="Name"
              value={user.name}
            />

            <InfoItem
              label="Email"
              value={user.email}
            />

            <InfoItem
              label="Role"
              value={user.role}
            />

            <InfoItem
              label="Status"
              value={user.status}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

interface DashboardCardProps {
  title: string;
  value: string;
  description: string;
}

function DashboardCard({
  title,
  value,
  description,
}: DashboardCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">
        {title}
      </p>

      <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}

interface ManagementCardProps {
  title: string;
  description: string;
  href: string;
}

function ManagementCard({
  title,
  description,
  href,
}: ManagementCardProps) {
  return (
    <a
      href={href}
      className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-semibold text-slate-900">
            {title}
          </h4>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            {description}
          </p>
        </div>

        <span className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-slate-700">
          →
        </span>
      </div>
    </a>
  );
}

interface InfoItemProps {
  label: string;
  value: string;
}

function InfoItem({
  label,
  value,
}: InfoItemProps) {
  return (
    <div className="rounded-lg bg-slate-50 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 text-sm font-medium capitalize text-slate-900">
        {value}
      </p>
    </div>
  );
}

