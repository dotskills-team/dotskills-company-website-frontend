"use client";

import { useAdminServices, useDeleteService } from "@/lib/queries/services.js";
import { useAuth } from "@/providers/auth-provider.js";
import Link from "next/link.js";

// import {
//   useAdminServices,
//   useDeleteService,
// } from "@/lib/queries/services.js";
// import {
//   useAdminServices,
//   useDeleteService,
// } from "../../../../lib/queries/services";

// import { useAuth } from "@/providers/auth-provider.js";
// import { useAuth } from "../../../../providers/auth-provider";

export default function AdminServicesPage() {
  const { accessToken } = useAuth();

  const {
    data,
    isLoading,
    isError,
    error,
  } = useAdminServices(accessToken ?? undefined);

  const deleteMutation = useDeleteService(
    accessToken ?? undefined,
  );

  const services = data?.data.services ?? [];

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this service?",
    );

    if (!confirmed) return;

    await deleteMutation.mutateAsync(id);
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <p className="text-sm text-slate-500">
          Loading services...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6">
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-600">
            {error instanceof Error
              ? error.message
              : "Failed to load services"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Services
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your company services.
          </p>
        </div>

        <Link
          href="/admin/services/new"
          className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Add Service
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Service
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Category
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Status
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Order
                </th>

                <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {services.map((service) => (
                <tr
                  key={service._id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-medium text-slate-900">
                        {service.title}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        /{service.slug}
                      </p>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {service.category}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        service.isPublished
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {service.isPublished
                        ? "Published"
                        : "Draft"}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {service.sortOrder}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/admin/services/${service._id}/edit`}
                        className="rounded-md border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Edit
                      </Link>

                      <button
                        type="button"
                        disabled={deleteMutation.isPending}
                        onClick={() =>
                          handleDelete(service._id)
                        }
                        className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {services.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    No services found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}