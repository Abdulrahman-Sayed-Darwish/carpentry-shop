import { api } from "@/api/axios";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse, PaginatedResponse } from "@/types/api.types";
import type { Product, ProductFilters } from "@/types/product.types";

export const ProductApi = {
  async getAll(filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> {
    const response = await api.get<PaginatedResponse<Product>>(ENDPOINTS.PRODUCTS.BASE, {
      params: filters,
    });
    return response.data;
  },

  async getById(id: string): Promise<Product> {
    const response = await api.get<ApiResponse<Product>>(ENDPOINTS.PRODUCTS.BY_ID(id));
    return response.data.data;
  },
};
