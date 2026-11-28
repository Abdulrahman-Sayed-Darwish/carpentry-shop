import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ProductApi } from "@/api/product.api";
import { queryKeys } from "@/api/queryKeys";
import type { ProductFilters } from "@/types/product.types";

export function useProducts(filters: ProductFilters = {}) {
  return useQuery({
    queryKey: queryKeys.products.list(filters),
    queryFn: () => ProductApi.getAll(filters),
    // Keep showing the previous page while the next one loads (no flicker)
    placeholderData: keepPreviousData,
  });
}

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.products.detail(id ?? ""),
    queryFn: () => ProductApi.getById(id as string),
    enabled: Boolean(id), // do not fetch until the route param exists
  });
}
