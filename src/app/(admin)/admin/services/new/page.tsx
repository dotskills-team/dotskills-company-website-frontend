"use client";

import { useCreateService } from "@/lib/queries/services.js";
import { useAuth } from "@/providers/auth-provider.js";
import type { CreateServiceInput } from "@/types/service.js";
import { useRouter } from "next/navigation.js";
import { toast } from "sonner";

import ServiceForm from "../../../../../components/admin/service/service-form.js";
// import { useCreateService } from "../../../../lib/queries/services.js";
// import { useAuth } from "../../../../providers/auth-provider.js";

// import type { CreateServiceInput } from "../../../../types/service.js";

export default function NewServicePage() {
  const router = useRouter();
  const { accessToken } = useAuth();

  const createMutation = useCreateService(
    accessToken ?? undefined,
  );

  const handleSubmit = async (
    data: CreateServiceInput,
  ) => {
    try {
      await createMutation.mutateAsync(data);

      toast.success("Service created successfully");

      router.push("/admin/services");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to create service",
      );
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Create Service
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Add a new service to your website.
        </p>
      </div>

      <ServiceForm
        onSubmit={handleSubmit}
        isSubmitting={createMutation.isPending}
      />
    </div>
  );
}



