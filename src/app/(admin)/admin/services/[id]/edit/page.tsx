"use client";

import { use } from "react";
import { useRouter } from "next/navigation.js";
import { toast } from "sonner";
import { useAuth } from "@/providers/auth-provider.js";
import { useAdminServices, useUpdateService } from "@/lib/queries/services.js";
import type { CreateServiceInput } from "@/types/service.js";

// import ServiceForm from "../../../../../components/admin/services/service-form.js";
// import {
//   useAdminService,
//   useUpdateService,
// } from "../../../../../lib/queries/services.js";
// import { useAuth } from "../../../../../providers/auth-provider.js";

// import type { CreateServiceInput } from "../../../../../types/service.js";

interface EditServicePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditServicePage({
  params,
}: EditServicePageProps) {
  const { id } = use(params);

  const router = useRouter();

  const { accessToken } = useAuth();

  const {
    data,
    isLoading,
    isError,
    error,
  } = useAdminServices(
    id,
    accessToken ?? undefined,
  );

  const updateMutation = useUpdateService(
    accessToken ?? undefined,
  );

  const handleSubmit = async (
    formData: CreateServiceInput,
  ) => {
    try {
      await updateMutation.mutateAsync({
        id,
        input: formData,
      });

      toast.success("Service updated successfully");

      router.push("/admin/services");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update service",
      );
    }
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <p className="text-sm text-slate-500">
          Loading service...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6">
        <div className="rounded-xl border border-red-200 bg-red-50 p-5">
          <p className="text-sm text-red-600">
            {error instanceof Error
              ? error.message
              : "Failed to load service"}
          </p>
        </div>
      </div>
    );
  }

  const service = data?.data.service;

  if (!service) {
    return (
      <div className="p-6">
        <p className="text-sm text-slate-500">
          Service not found.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Edit Service
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Update the service information.
        </p>
      </div>

      <ServiceForm
        initialData={service}
        onSubmit={handleSubmit}
        isSubmitting={updateMutation.isPending}
      />
    </div>
  );
}