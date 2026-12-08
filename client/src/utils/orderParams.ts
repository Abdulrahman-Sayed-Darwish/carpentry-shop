import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/types/order.types";
import type { OrderStatus, PaymentStatus } from "@/types/order.types";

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
