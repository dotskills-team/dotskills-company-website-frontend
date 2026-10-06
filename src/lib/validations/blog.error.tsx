import type { ApiError } from "@/lib/api/client";

import type { BlogPostFormInput } from "./blog.schema";

type FormField = keyof BlogPostFormInput;

export interface FormFieldError {
  field: FormField;
  message: string;
}

/** Backend path (without the leading "body.") → form field name */
const SERVER_PATH_TO_FIELD: ReadonlyArray<readonly [string, FormField]> = [
  ["slug", "slug"],
  ["title", "title"],
  ["excerpt", "excerpt"],
  ["category", "category"],
  ["tags", "tags"],
  ["coverImage", "coverImage"],
  ["publishedAt", "publishedAt"],
  ["author.name", "authorName"],
  ["author.role", "authorRole"],
  ["author.initials", "authorInitials"],
  ["author.bio", "authorBio"],
];

const resolveField = (rawPath: string): FormField | undefined => {
  const path = rawPath.replace(/^body\./, "");

  return SERVER_PATH_TO_FIELD.find(
    ([key]) => path === key || path.startsWith(`${key}.`),
  )?.[1];
};

/** Maps backend validation / conflict errors onto the matching form inputs. */
export const getBlogFormErrors = (error: ApiError): FormFieldError[] => {
  // Duplicate slug
  if (error.statusCode === 409) {
    return [{ field: "slug", message: error.message }];
  }

  const result: FormFieldError[] = [];

  for (const item of error.errors) {
    const field = resolveField(item.path);

    if (field && !result.some((entry) => entry.field === field)) {
      result.push({ field, message: item.message });
    }
  }

  return result;
};