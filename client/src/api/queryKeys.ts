import type { ProductFilters } from "@/types/product.types";
import type { WorkFilters } from "@/types/work.types";
import type { AdminOrderFilters, OrderFilters } from "@/types/order.types";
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
  orders: {
    all: ["orders"] as const,
    mine: (filters: OrderFilters) => ["orders", "mine", filters] as const,
    detail: (id: string) => ["orders", "detail", id] as const,
    admin: (filters: AdminOrderFilters) => ["orders", "admin", filters] as const,
  },
  customRequests: {
    all: ["customRequests"] as const,
    mine: ["customRequests", "mine"] as const,
    detail: (id: string) => ["customRequests", "detail", id] as const,
  },
} as const;
