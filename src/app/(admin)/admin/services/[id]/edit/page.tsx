
"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import ServiceForm from "@/components/admin/service/service-form";
import {
  useAdminServices,
  useUpdateService,
} from "@/lib/queries/services";
import type { CreateServiceInput } from "@/types/service";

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

  const {
    data,
    isLoading,
    isError,
    error,
  } = useAdminServices(id);

  const updateMutation = useUpdateService();

  const handleSubmit = async (
    formData: CreateServiceInput,
  ): Promise<void> => {
    try {
      await updateMutation.mutateAsync({
        id,
        input: formData,
      });

      toast.success("Service updated successfully");

      router.push("/admin/services");
    } catch (error: unknown) {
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

  const service = data?.data.services?.find(
    (item) => item._id === id,
  );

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

