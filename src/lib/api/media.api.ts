import { apiClient } from "./client";
import type { BlogImage } from "@/types/blog";

interface MediaUploadResponse {
  success: boolean;
  message: string;
  data: BlogImage;
}

export const mediaApi = {
  async uploadBlogImage(file: File): Promise<BlogImage> {
    const formData = new FormData();
    formData.append("image", file, file.name);

    const { data } = await apiClient.post<MediaUploadResponse>(
      "/media/blog-image",
      formData,
      { timeout: 60_000 }, // uploads can be slower than normal requests
    );

    return data.data;
  },
};