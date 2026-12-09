import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AdminOrderApi, OrderApi } from "@/api/order.api";
import { queryKeys } from "@/api/queryKeys";
import type {
  AdminOrderFilters,
  OrderFilters,
  OrderStatus,
  PaymentStatus,
} from "@/types/order.types";
import { isNotFoundError } from "@/utils/errors";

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

export function useMyOrders(filters: OrderFilters = {}) {
  return useQuery({
    queryKey: queryKeys.orders.mine(filters),
    queryFn: () => OrderApi.getMine(filters),
    placeholderData: keepPreviousData, // no flicker when changing page
  });
}

export function useOrder(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.orders.detail(id ?? ""),
    queryFn: () => OrderApi.getById(id as string),
    enabled: Boolean(id),
    // A 404 (not found or not yours) will not fix itself
    retry: (failureCount, error) => !isNotFoundError(error) && failureCount < 1,
  });
}

export function useCancelOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: OrderApi.cancel,
    // Runs on success AND failure: stock was restored, or the order status was different than we thought
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      void queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
    },
  });
}

//admin

export function useAdminOrders(filters: AdminOrderFilters = {}) {
  return useQuery({
    queryKey: queryKeys.orders.admin(filters),
    queryFn: () => AdminOrderApi.getAll(filters),
    placeholderData: keepPreviousData, // no flicker when changing page or filter
  });
}
export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      AdminOrderApi.updateStatus(id, status),

    onSettled: (_updatedOrder, _error, variables) => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.orders.all,
      });

      if (variables.status === "cancelled") {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.products.all,
        });
      }
    },
  });
}

export function useUpdateOrderPaymentStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, paymentStatus }: { id: string; paymentStatus: PaymentStatus }) =>
      AdminOrderApi.updatePayment(id, paymentStatus),

    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.orders.all,
      });
    },
  });
}
