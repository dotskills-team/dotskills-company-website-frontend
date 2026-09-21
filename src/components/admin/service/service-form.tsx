"use client";

import { Plus, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import type {
  CreateServiceInput,
  Service,
} from "../../../types/service.js";

interface ServiceFormProps {
  initialData?: Service;
  isSubmitting?: boolean;
  onSubmit: (data: CreateServiceInput) => Promise<void>;
}

const emptyFeature = {
  title: "",
  description: "",
  icon: "",
};

const emptyBenefit = {
  title: "",
  description: "",
  icon: "",
};

const emptyProcess = {
  number: "",
  title: "",
  description: "",
};

const emptyFaq = {
  question: "",
  answer: "",
};

export default function ServiceForm({
  initialData,
  isSubmitting = false,
  onSubmit,
}: ServiceFormProps) {
  const [form, setForm] = useState<CreateServiceInput>({
    slug: "",
    title: "",
    category: "",
    icon: "",
    shortDescription: "",
    description: "",

    image: {
      url: "",
      alt: "",
    },

    technologies: [],

    features: [],

    benefits: [],

    process: [],

    useCases: [],

    faqs: [],

    isPublished: false,

    sortOrder: 0,
  });

  useEffect(() => {
    if (!initialData) return;

    setForm({
      slug: initialData.slug,
      title: initialData.title,
      category: initialData.category,
      icon: initialData.icon,
      shortDescription: initialData.shortDescription,
      description: initialData.description,

      image: {
        url: initialData.image?.url ?? "",
        alt: initialData.image?.alt ?? "",
      },

      technologies: initialData.technologies ?? [],
      features: initialData.features ?? [],
      benefits: initialData.benefits ?? [],
      process: initialData.process ?? [],
      useCases: initialData.useCases ?? [],
      faqs: initialData.faqs ?? [],

      isPublished: initialData.isPublished,
      sortOrder: initialData.sortOrder,
    });
  }, [initialData]);

  const updateField = <
    K extends keyof CreateServiceInput,
  >(
    field: K,
    value: CreateServiceInput[K],
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateImage = (
    field: "url" | "alt",
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      image: {
        ...previous.image,
        [field]: value,
      },
    }));
  };

  const addTechnology = () => {
    setForm((previous) => ({
      ...previous,
      technologies: [
        ...previous.technologies,
        "",
      ],
    }));
  };

  const updateTechnology = (
    index: number,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      technologies: previous.technologies.map(
        (item, itemIndex) =>
          itemIndex === index ? value : item,
      ),
    }));
  };

  const removeTechnology = (index: number) => {
    setForm((previous) => ({
      ...previous,
      technologies: previous.technologies.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }));
  };

  const addFeature = () => {
    setForm((previous) => ({
      ...previous,
      features: [
        ...previous.features,
        { ...emptyFeature },
      ],
    }));
  };

  const updateFeature = (
    index: number,
    field: keyof typeof emptyFeature,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      features: previous.features.map(
        (item, itemIndex) =>
          itemIndex === index
            ? { ...item, [field]: value }
            : item,
      ),
    }));
  };

  const removeFeature = (index: number) => {
    setForm((previous) => ({
      ...previous,
      features: previous.features.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }));
  };

  const addBenefit = () => {
    setForm((previous) => ({
      ...previous,
      benefits: [
        ...previous.benefits,
        { ...emptyBenefit },
      ],
    }));
  };

  const updateBenefit = (
    index: number,
    field: keyof typeof emptyBenefit,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      benefits: previous.benefits.map(
        (item, itemIndex) =>
          itemIndex === index
            ? { ...item, [field]: value }
            : item,
      ),
    }));
  };

  const removeBenefit = (index: number) => {
    setForm((previous) => ({
      ...previous,
      benefits: previous.benefits.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }));
  };

  const addProcess = () => {
    setForm((previous) => ({
      ...previous,
      process: [
        ...previous.process,
        { ...emptyProcess },
      ],
    }));
  };

  const updateProcess = (
    index: number,
    field: keyof typeof emptyProcess,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      process: previous.process.map(
        (item, itemIndex) =>
          itemIndex === index
            ? { ...item, [field]: value }
            : item,
      ),
    }));
  };

  const removeProcess = (index: number) => {
    setForm((previous) => ({
      ...previous,
      process: previous.process.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }));
  };

  const addUseCase = () => {
    setForm((previous) => ({
      ...previous,
      useCases: [
        ...previous.useCases,
        "",
      ],
    }));
  };

  const updateUseCase = (
    index: number,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      useCases: previous.useCases.map(
        (item, itemIndex) =>
          itemIndex === index ? value : item,
      ),
    }));
  };

  const removeUseCase = (index: number) => {
    setForm((previous) => ({
      ...previous,
      useCases: previous.useCases.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }));
  };

  const addFaq = () => {
    setForm((previous) => ({
      ...previous,
      faqs: [
        ...previous.faqs,
        { ...emptyFaq },
      ],
    }));
  };

  const updateFaq = (
    index: number,
    field: keyof typeof emptyFaq,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      faqs: previous.faqs.map(
        (item, itemIndex) =>
          itemIndex === index
            ? { ...item, [field]: value }
            : item,
      ),
    }));
  };

  const removeFaq = (index: number) => {
    setForm((previous) => ({
      ...previous,
      faqs: previous.faqs.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }));
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    await onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Basic Information */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Basic Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Basic information about this service.
          </p>
        </div>

        <div className="grid gap-5 p-6 md:grid-cols-2">
          <Input
            label="Service Title"
            value={form.title}
            onChange={(value) =>
              updateField("title", value)
            }
            required
          />

          <Input
            label="Slug"
            value={form.slug}
            onChange={(value) =>
              updateField("slug", value)
            }
            placeholder="web-development"
            required
          />

          <Input
            label="Category"
            value={form.category}
            onChange={(value) =>
              updateField("category", value)
            }
            placeholder="Web Development"
            required
          />

          <Input
            label="Icon"
            value={form.icon}
            onChange={(value) =>
              updateField("icon", value)
            }
            placeholder="Code2"
          />

          <div className="md:col-span-2">
            <Textarea
              label="Short Description"
              value={form.shortDescription}
              onChange={(value) =>
                updateField(
                  "shortDescription",
                  value,
                )
              }
              required
            />
          </div>

          <div className="md:col-span-2">
            <Textarea
              label="Description"
              value={form.description}
              onChange={(value) =>
                updateField("description", value)
              }
              rows={7}
              required
            />
          </div>
        </div>
      </section>

      {/* Image */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Service Image
          </h2>
        </div>

        <div className="grid gap-5 p-6 md:grid-cols-2">
          <Input
            label="Image URL"
            value={form.image.url}
            onChange={(value) =>
              updateImage("url", value)
            }
            placeholder="https://..."
          />

          <Input
            label="Image Alt Text"
            value={form.image.alt}
            onChange={(value) =>
              updateImage("alt", value)
            }
            placeholder="Web development service"
          />
        </div>
      </section>

      {/* Technologies */}
      <DynamicSection
        title="Technologies"
        description="Technologies used for this service."
        buttonText="Add Technology"
        onAdd={addTechnology}
      >
        {form.technologies.map(
          (technology, index) => (
            <div
              key={`technology-${index}`}
              className="flex gap-3"
            >
              <input
                value={technology}
                onChange={(event) =>
                  updateTechnology(
                    index,
                    event.target.value,
                  )
                }
                placeholder="Next.js"
                className={inputClass}
              />

              <RemoveButton
                onClick={() =>
                  removeTechnology(index)
                }
              />
            </div>
          ),
        )}
      </DynamicSection>

      {/* Features */}
      <DynamicSection
        title="Features"
        description="Key features of this service."
        buttonText="Add Feature"
        onAdd={addFeature}
      >
        {form.features.map(
          (feature, index) => (
            <div
              key={`feature-${index}`}
              className="rounded-lg border border-slate-200 p-4"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Title"
                  value={feature.title}
                  onChange={(value) =>
                    updateFeature(
                      index,
                      "title",
                      value,
                    )
                  }
                />

                <Input
                  label="Icon"
                  value={feature.icon}
                  onChange={(value) =>
                    updateFeature(
                      index,
                      "icon",
                      value,
                    )
                  }
                />

                <div className="md:col-span-2">
                  <Textarea
                    label="Description"
                    value={feature.description}
                    onChange={(value) =>
                      updateFeature(
                        index,
                        "description",
                        value,
                      )
                    }
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <RemoveButton
                  onClick={() =>
                    removeFeature(index)
                  }
                />
              </div>
            </div>
          ),
        )}
      </DynamicSection>

      {/* Benefits */}
      <DynamicSection
        title="Benefits"
        description="Business benefits of this service."
        buttonText="Add Benefit"
        onAdd={addBenefit}
      >
        {form.benefits.map(
          (benefit, index) => (
            <div
              key={`benefit-${index}`}
              className="rounded-lg border border-slate-200 p-4"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Title"
                  value={benefit.title}
                  onChange={(value) =>
                    updateBenefit(
                      index,
                      "title",
                      value,
                    )
                  }
                />

                <Input
                  label="Icon"
                  value={benefit.icon}
                  onChange={(value) =>
                    updateBenefit(
                      index,
                      "icon",
                      value,
                    )
                  }
                />

                <div className="md:col-span-2">
                  <Textarea
                    label="Description"
                    value={benefit.description}
                    onChange={(value) =>
                      updateBenefit(
                        index,
                        "description",
                        value,
                      )
                    }
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <RemoveButton
                  onClick={() =>
                    removeBenefit(index)
                  }
                />
              </div>
            </div>
          ),
        )}
      </DynamicSection>

      {/* Process */}
      <DynamicSection
        title="Process"
        description="Steps followed to deliver this service."
        buttonText="Add Process Step"
        onAdd={addProcess}
      >
        {form.process.map(
          (step, index) => (
            <div
              key={`process-${index}`}
              className="rounded-lg border border-slate-200 p-4"
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Input
                  label="Number"
                  value={step.number}
                  onChange={(value) =>
                    updateProcess(
                      index,
                      "number",
                      value,
                    )
                  }
                  placeholder="01"
                />

                <div className="md:col-span-2">
                  <Input
                    label="Title"
                    value={step.title}
                    onChange={(value) =>
                      updateProcess(
                        index,
                        "title",
                        value,
                      )
                    }
                  />
                </div>

                <div className="md:col-span-3">
                  <Textarea
                    label="Description"
                    value={step.description}
                    onChange={(value) =>
                      updateProcess(
                        index,
                        "description",
                        value,
                      )
                    }
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <RemoveButton
                  onClick={() =>
                    removeProcess(index)
                  }
                />
              </div>
            </div>
          ),
        )}
      </DynamicSection>

      {/* Use Cases */}
      <DynamicSection
        title="Use Cases"
        description="Common use cases for this service."
        buttonText="Add Use Case"
        onAdd={addUseCase}
      >
        {form.useCases.map(
          (useCase, index) => (
            <div
              key={`use-case-${index}`}
              className="flex gap-3"
            >
              <input
                value={useCase}
                onChange={(event) =>
                  updateUseCase(
                    index,
                    event.target.value,
                  )
                }
                placeholder="Business websites"
                className={inputClass}
              />

              <RemoveButton
                onClick={() =>
                  removeUseCase(index)
                }
              />
            </div>
          ),
        )}
      </DynamicSection>

      {/* FAQs */}
      <DynamicSection
        title="FAQs"
        description="Frequently asked questions."
        buttonText="Add FAQ"
        onAdd={addFaq}
      >
        {form.faqs.map(
          (faq, index) => (
            <div
              key={`faq-${index}`}
              className="rounded-lg border border-slate-200 p-4"
            >
              <div className="space-y-4">
                <Input
                  label="Question"
                  value={faq.question}
                  onChange={(value) =>
                    updateFaq(
                      index,
                      "question",
                      value,
                    )
                  }
                />

                <Textarea
                  label="Answer"
                  value={faq.answer}
                  onChange={(value) =>
                    updateFaq(
                      index,
                      "answer",
                      value,
                    )
                  }
                />
              </div>

              <div className="mt-4 flex justify-end">
                <RemoveButton
                  onClick={() =>
                    removeFaq(index)
                  }
                />
              </div>
            </div>
          ),
        )}
      </DynamicSection>

      {/* Publishing */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Publishing
          </h2>
        </div>

        <div className="grid gap-5 p-6 md:grid-cols-2">
          <Input
            label="Sort Order"
            type="number"
            value={String(form.sortOrder)}
            onChange={(value) =>
              updateField(
                "sortOrder",
                Number(value),
              )
            }
          />

          <label className="flex items-center gap-3 pt-7">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(event) =>
                updateField(
                  "isPublished",
                  event.target.checked,
                )
              }
              className="h-4 w-4 rounded border-slate-300"
            />

            <span className="text-sm font-medium text-slate-700">
              Publish this service
            </span>
          </label>
        </div>
      </section>

      {/* Submit */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting
            ? "Saving..."
            : initialData
              ? "Update Service"
              : "Create Service"}
        </button>
      </div>
    </form>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-100";

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className={inputClass}
      />
    </div>
  );
}

function Textarea({
  label,
  value,
  onChange,
  rows = 4,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <textarea
        value={value}
        rows={rows}
        required={required}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className={`${inputClass} resize-y`}
      />
    </div>
  );
}

function DynamicSection({
  title,
  description,
  buttonText,
  onAdd,
  children,
}: {
  title: string;
  description: string;
  buttonText: string;
  onAdd: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            {title}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {description}
          </p>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          <Plus className="h-4 w-4" />
          {buttonText}
        </button>
      </div>

      <div className="space-y-4 p-6">
        {children}

        {React.Children.count(children) === 0 && (
          <p className="py-6 text-center text-sm text-slate-400">
            Nothing added yet.
          </p>
        )}
      </div>
    </section>
  );
}

function RemoveButton({
  onClick,
}: {
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-red-200 text-red-500 transition hover:bg-red-50"
      aria-label="Remove"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}