import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/types/order.types";
import type { OrderStatus, PaymentStatus, AdminOrderFilters } from "@/types/order.types";

// URL -> filter. Anything missing or invalid falls back to the default ("pending"),
// so a hand-edited URL like ?status=abc can never reach the server
export function parseOrderStatusParam(value: string | null): OrderStatus | "all" {
  if (value === "all") return "all";
  return ORDER_STATUSES.find((status) => status === value) ?? "pending";
}

// No default here: missing or invalid means "all payment states"
export function parsePaymentStatusParam(value: string | null): PaymentStatus | undefined {
  return PAYMENT_STATUSES.find((status) => status === value);
}
const ORDERS_PAGE_SIZE = 10;
export function buildOrderFilters(
  status: OrderStatus | "all",
  paymentStatus: PaymentStatus | undefined,
  page: number,
): AdminOrderFilters {
  return {
    status: status === "all" ? undefined : status,
    paymentStatus,
    page,
    limit: ORDERS_PAGE_SIZE,
  };
}

export interface OrderParamChanges {
  status?: OrderStatus | "all";
  paymentStatus?: PaymentStatus | "all";
  page?: number;
}

// Returns the next URL params after the admin changes a filter or the page.
// Pure function (no React): easy to reason about and to test.
export function updateOrderSearchParams(
  current: URLSearchParams,
  changes: OrderParamChanges,
): URLSearchParams {
  const next = new URLSearchParams(current);

  // Written explicitly, even "pending": an old link keeps its meaning if the default changes later
  if (changes.status !== undefined) next.set("status", changes.status);

  // "all payment states" is the absence of the param (the server treats a missing paymentStatus as all)
  if (changes.paymentStatus !== undefined) {
    if (changes.paymentStatus === "all") next.delete("paymentStatus");
    else next.set("paymentStatus", changes.paymentStatus);
  }

  if (changes.page !== undefined) {
    // Page 1 is the default, so it stays out of the URL
    if (changes.page > 1) next.set("page", String(changes.page));
    else next.delete("page");
  } else {
    // A filter changed: results usually shrink, so the old page may not exist anymore
    next.delete("page");
  }

  return next;
}
