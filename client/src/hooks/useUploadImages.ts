import { useMutation } from "@tanstack/react-query";
import { UploadApi } from "@/api/upload.api";

// Uploads the picked files and resolves with their Cloudinary URLs
export function useUploadImages() {
  return useMutation({
    mutationFn: UploadApi.uploadCustomerImages,
  });
}
