import { ORDER_TRANSITIONS, type OrderStatus } from "@/types/order.types";
export function isFinalStatus(status: OrderStatus): boolean {
  return ORDER_TRANSITIONS[status].length === 0;
}
