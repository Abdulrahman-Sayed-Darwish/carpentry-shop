import Select from "@/components/ui/Select";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/types/order.types";
import type { OrderStatus, PaymentStatus } from "@/types/order.types";
import { ORDER_STATUS_LABELS, PAYMENT_STATUS_LABELS } from "@/utils/orderLabels";
import { parseOrderStatusParam, parsePaymentStatusParam } from "@/utils/orderParams";

interface OrderFiltersProps {
  status: OrderStatus | "all";
  paymentStatus: PaymentStatus | undefined; // undefined means "all payment states"
  onStatusChange: (status: OrderStatus | "all") => void;
  onPaymentStatusChange: (paymentStatus: PaymentStatus | "all") => void;
}

export default function OrderFilters({
  status,
  paymentStatus,
  onStatusChange,
  onPaymentStatusChange,
}: OrderFiltersProps) {
  return (
    <form
      role="search"
      aria-label="تصفية الطلبات"
      className="mb-4 grid gap-4 rounded-card border border-border bg-surface p-4 sm:grid-cols-2"
    >
      <Select
        label="حالة الطلب"
        value={status}
        // The select gives a plain string, so it goes through the same safe parser the URL uses
        onChange={(event) => onStatusChange(parseOrderStatusParam(event.target.value))}
      >
        <option value="all">الكل</option>
        {ORDER_STATUSES.map((value) => (
          <option key={value} value={value}>
            {ORDER_STATUS_LABELS[value].label}
          </option>
        ))}
      </Select>

      <Select
        label="حالة الدفع"
        value={paymentStatus ?? "all"}
        onChange={(event) =>
          onPaymentStatusChange(parsePaymentStatusParam(event.target.value) ?? "all")
        }
      >
        <option value="all">الكل</option>
        {PAYMENT_STATUSES.map((value) => (
          <option key={value} value={value}>
            {PAYMENT_STATUS_LABELS[value].label}
          </option>
        ))}
      </Select>
    </form>
  );
}
