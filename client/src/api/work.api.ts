import { api } from "@/api/axios";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse, PaginatedResponse } from "@/types/api.types";
import type { Work, WorkFilters } from "@/types/work.types";

export const WorkApi = {
  async getAll(filters: WorkFilters = {}): Promise<PaginatedResponse<Work>> {
    const response = await api.get<PaginatedResponse<Work>>(ENDPOINTS.WORKS.BASE, {
      params: filters,
    });
    return response.data;
  },

  async getById(id: string): Promise<Work> {
    const response = await api.get<ApiResponse<Work>>(ENDPOINTS.WORKS.BY_ID(id));
    return response.data.data;
  },
};
