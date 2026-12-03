import Badge from "@/components/ui/Badge";
import type { OrderStatus, PaymentStatus } from "@/types/order.types";
import { ORDER_STATUS_LABELS, PAYMENT_STATUS_LABELS } from "@/utils/orderLabels";

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const { label, tone } = ORDER_STATUS_LABELS[status];
  return <Badge tone={tone}>{label}</Badge>;
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const { label, tone } = PAYMENT_STATUS_LABELS[status];
  return <Badge tone={tone}>{label}</Badge>;
}
