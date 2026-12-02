import { useMutation, useQueryClient } from "@tanstack/react-query";
import { OrderApi } from "@/api/order.api";
import { queryKeys } from "@/api/queryKeys";

export function useCreateOrder() {
  const queryClient = useQueryClient();

  // Stock changed (or a product became unavailable), so cart and product data must be refetched.
  // This applies on success (stock went down) and on failure (our data was stale).
  const refreshProducts = () => queryClient.invalidateQueries({ queryKey: queryKeys.products.all });

  return useMutation({
    mutationFn: OrderApi.create,
    onSuccess: () => {
      void refreshProducts();
      void queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
    },
    onError: () => {
      void refreshProducts();
    },
  });
}
