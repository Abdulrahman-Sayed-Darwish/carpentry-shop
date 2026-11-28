import { api } from "@/api/axios";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse } from "@/types/api.types";
import type { Category } from "@/types/category.types";

export const CategoryApi = {
  async getAll(): Promise<Category[]> {
    const response = await api.get<ApiResponse<Category[]>>(ENDPOINTS.CATEGORIES.BASE);
    return response.data.data;
  },
};
