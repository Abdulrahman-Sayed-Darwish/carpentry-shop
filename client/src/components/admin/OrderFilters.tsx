import { CreditCard, Filter, RefreshCw } from "lucide-react";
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
      className="rounded-3xl border border-border bg-surface p-5 shadow-2xs sm:p-6"
    >
      <div className="mb-4 flex items-center gap-2 border-b border-border/70 pb-3.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Filter aria-hidden="true" size={16} />
        </span>
        <div>
          <h2 className="text-sm font-extrabold text-text sm:text-base">تصفية الطلبات</h2>
          <p className="text-[11px] font-medium text-muted">
            اختر حالة التنفيذ أو حالة الدفع لعرض الطلبات المطابقة
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-muted">
            <RefreshCw aria-hidden="true" size={13} className="text-primary" />
            <span>حسب حالة التنفيذ</span>
          </div>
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
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-muted">
            <CreditCard aria-hidden="true" size={13} className="text-primary" />
            <span>حسب حالة الدفع</span>
          </div>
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
        </div>
      </div>
    </form>
  );
}
