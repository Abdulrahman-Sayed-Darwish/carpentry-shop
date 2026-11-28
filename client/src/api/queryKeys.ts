import type { ProductFilters } from "@/types/product.types";
import type { WorkFilters } from "@/types/work.types";

export const queryKeys = {
  categories: {
    all: ["categories"] as const,
  },
  products: {
    all: ["products"] as const,
    list: (filters: ProductFilters) => ["products", "list", filters] as const,
    detail: (id: string) => ["products", "detail", id] as const,
  },
  works: {
    all: ["works"] as const,
    list: (filters: WorkFilters) => ["works", "list", filters] as const,
    detail: (id: string) => ["works", "detail", id] as const,
  },
} as const;
