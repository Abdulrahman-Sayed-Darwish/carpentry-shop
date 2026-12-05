import { api } from "@/api/axios";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse } from "@/types/api.types";

export const UploadApi = {
  // Customer upload: logged-in users only, max 5 images (docs/api.md)
  async uploadCustomerImages(files: File[]): Promise<string[]> {
    const formData = new FormData();
    // The field name must be exactly "images" (the server uses upload.array("images"))
    files.forEach((file) => formData.append("images", file));

    // No manual Content-Type: the browser adds it together with the multipart boundary
    const response = await api.post<ApiResponse<{ urls: string[] }>>(
      ENDPOINTS.UPLOADS.CUSTOMER,
      formData,
    );
    return response.data.data.urls;
  },
};
