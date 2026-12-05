import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ensureFreshSession } from "@/api/ensureSession";
import { CustomRequestApi } from "@/api/customRequest.api";
import { queryKeys } from "@/api/queryKeys";
import { UploadApi } from "@/api/upload.api";
import type { CustomRequestValues } from "@/schemas/customRequest.schemas";
import { buildCustomRequestPayload } from "@/utils/customRequest";

interface SubmitVariables {
  values: CustomRequestValues;
  files: File[];
}

// One mutation for the whole flow: refresh session -> upload images -> create the request.
// If the upload fails the request is not created, and the user sees the reason.
export function useSubmitCustomRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ values, files }: SubmitVariables) => {
      await ensureFreshSession();
      const urls = files.length > 0 ? await UploadApi.uploadCustomerImages(files) : [];
      return CustomRequestApi.create(buildCustomRequestPayload(values, urls));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.customRequests.all });
    },
  });
}
