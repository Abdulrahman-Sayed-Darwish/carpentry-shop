import { useQueries } from "@tanstack/react-query";
import { ProductApi } from "@/api/product.api";
import { queryKeys } from "@/api/queryKeys";
import { useCartStore } from "@/store/cart.store";
import type { Product } from "@/types/product.types";
import { isNotFoundError } from "@/utils/errors";

export type CartLineStatus =
  | "loading"
  | "ok"
  | "unavailable" // product deleted or hidden (server answers 404)
  | "out-of-stock"
  | "exceeds-stock" // cart quantity is higher than the stock
  | "error"; // network or server problem

export interface CartLine {
  productId: string;
  quantity: number;
  product?: Product;
  status: CartLineStatus;
}

// Joins the cart (ids + quantities) with fresh product data from the API
export function useCartLines() {
  const items = useCartStore((state) => state.items);

  const results = useQueries({
    queries: items.map((item) => ({
      queryKey: queryKeys.products.detail(item.productId),
      queryFn: () => ProductApi.getById(item.productId),
      staleTime: 0, // re-check price and stock every time the cart opens
      retry: (failureCount: number, error: unknown) => !isNotFoundError(error) && failureCount < 1,
    })),
  });

  const lines: CartLine[] = items.map((item, index) => {
    const result = results[index];
    const product = result?.data;

    if (product) {
      let status: CartLineStatus = "ok";
      if (product.stock <= 0) status = "out-of-stock";
      else if (item.quantity > product.stock) status = "exceeds-stock";
      return { ...item, product, status };
    }

    if (result?.isError) {
      return { ...item, status: isNotFoundError(result.error) ? "unavailable" : "error" };
    }

    return { ...item, status: "loading" };
  });

  const isLoading = lines.some((line) => line.status === "loading");
  const hasError = lines.some((line) => line.status === "error");
  const hasProblem = lines.some((line) => line.status !== "ok" && line.status !== "loading");

  // Display only: the server recalculates the real total when the order is created
  const total = lines.reduce(
    (sum, line) =>
      line.status === "ok" && line.product ? sum + line.product.price * line.quantity : sum,
    0,
  );

  const refetch = () => {
    results.forEach((result) => void result.refetch());
  };

  return { lines, isLoading, hasError, hasProblem, total, refetch };
}
