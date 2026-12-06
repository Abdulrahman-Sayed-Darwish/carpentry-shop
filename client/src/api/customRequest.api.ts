import { api } from "@/api/axios";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse } from "@/types/api.types";
import type { CreateCustomRequestPayload, CustomRequest } from "@/types/customRequest.types";

export const CustomRequestApi = {
  // Open to guests: if a token exists the server links the request to the account
  async create(payload: CreateCustomRequestPayload): Promise<CustomRequest> {
    const response = await api.post<ApiResponse<CustomRequest>>(
      ENDPOINTS.CUSTOM_REQUESTS.BASE,
      payload,
    );
    return response.data.data;
  },

  // Logged-in customers only. The server returns a plain list (no pagination)
  async getMine(): Promise<CustomRequest[]> {
    const response = await api.get<ApiResponse<CustomRequest[]>>(ENDPOINTS.CUSTOM_REQUESTS.MY);
    return response.data.data;
  },

  async getById(id: string): Promise<CustomRequest> {
    const response = await api.get<ApiResponse<CustomRequest>>(ENDPOINTS.CUSTOM_REQUESTS.BY_ID(id));
    return response.data.data;
  },
};
