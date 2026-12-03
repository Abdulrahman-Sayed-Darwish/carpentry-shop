import type { OrderStatus, PaymentStatus } from "@/types/order.types";

type Tone = "neutral" | "success" | "warning" | "danger";

// Text is always shown with the colour, so meaning never depends on colour alone
export const ORDER_STATUS_LABELS: Record<OrderStatus, { label: string; tone: Tone }> = {
  pending: { label: "قيد المراجعة", tone: "warning" },
  confirmed: { label: "تم التأكيد", tone: "neutral" },
  "in-progress": { label: "قيد التنفيذ", tone: "neutral" },
  delivered: { label: "تم التسليم", tone: "success" },
  cancelled: { label: "ملغي", tone: "danger" },
};

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, { label: string; tone: Tone }> = {
  unpaid: { label: "لم يتم الدفع", tone: "warning" },
  paid: { label: "تم الدفع", tone: "success" },
};
