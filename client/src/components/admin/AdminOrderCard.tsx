import { ArrowUpLeft, Calendar, Package, User } from "lucide-react";
import { Link } from "react-router";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/orders/OrderStatusBadge";
import { PATHS } from "@/routes/paths";
import type { AdminOrder } from "@/types/order.types";
import { formatDate, formatOrderNumber } from "@/utils/formatOrder";
import { formatPrice } from "@/utils/formatPrice";

export default function AdminOrderCard({ order }: { order: AdminOrder }) {
  const pieces = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <article className="group relative flex flex-col gap-3.5 rounded-3xl border border-border bg-surface p-5 shadow-2xs transition-all duration-200 focus-within:-translate-y-0.5 focus-within:border-primary/35 focus-within:shadow-md hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md">
      {/* Top Row: Order Number + Arrow */}
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <h2 className="text-base font-extrabold text-primary sm:text-lg">
            {/* The link is stretched over the whole card, so the card is one click target */}
            <Link
              to={PATHS.adminOrderDetails(order.id)}
              className="after:absolute after:inset-0 focus:outline-none"
            >
              طلب{" "}
              <bdi
                dir="ltr"
                className="rounded-lg bg-primary/10 px-2 py-0.5 font-mono text-sm font-extrabold ring-1 ring-primary/20 ring-inset"
              >
                {formatOrderNumber(order.id)}
              </bdi>
            </Link>
          </h2>

          <p className="flex items-center gap-1.5 text-sm font-bold text-text">
            <User aria-hidden="true" size={14} className="shrink-0 text-primary/80" />
            <span>{order.shippingAddress.name}</span>
          </p>
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-slate-50/80 text-muted transition-all duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-surface"
        >
          <ArrowUpLeft size={17} />
        </span>
      </div>

      {/* Meta Info: Date & Pieces */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1 ring-1 ring-border/70 ring-inset">
          <Calendar aria-hidden="true" size={13} className="text-primary/80" />
          <time>{formatDate(order.createdAt)}</time>
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1 tabular-nums ring-1 ring-border/70 ring-inset">
          <Package aria-hidden="true" size={13} className="text-primary/80" />
          <span>{pieces} قطعة</span>
        </span>
      </div>

      {/* Status Badges */}
      <div className="flex flex-wrap items-center gap-2">
        <OrderStatusBadge status={order.status} />
        <PaymentStatusBadge status={order.paymentStatus} />
      </div>

      {/* Footer: Total Amount */}
      <div className="flex items-center justify-between border-t border-border/60 pt-3">
        <span className="text-xs font-semibold text-muted">الإجمالي</span>
        <p className="text-lg font-black tracking-tight text-primary tabular-nums">
          {formatPrice(order.totalAmount)}
        </p>
      </div>
    </article>
  );
}
