import { Link } from "react-router";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/orders/OrderStatusBadge";
import { PATHS } from "@/routes/paths";
import type { AdminOrder } from "@/types/order.types";
import { formatDate, formatOrderNumber } from "@/utils/formatOrder";
import { formatPrice } from "@/utils/formatPrice";

export default function AdminOrderCard({ order }: { order: AdminOrder }) {
  const pieces = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <article className="relative flex flex-col gap-2 rounded-card border border-border bg-surface p-4 transition-shadow focus-within:shadow-card-hover">
      <h2 className="text-lg">
        {/* The link is stretched over the whole card, so the card is one click target */}
        <Link
          to={PATHS.adminOrderDetails(order.id)}
          className="after:absolute after:inset-0 hover:text-primary"
        >
          طلب <bdi dir="ltr">{formatOrderNumber(order.id)}</bdi>
        </Link>
      </h2>

      <p>{order.shippingAddress.name}</p>
      <p className="text-sm text-muted">
        {formatDate(order.createdAt)} · {pieces} قطعة
      </p>
      <p className="font-bold text-primary">{formatPrice(order.totalAmount)}</p>

      <div className="flex flex-wrap gap-2">
        <OrderStatusBadge status={order.status} />
        <PaymentStatusBadge status={order.paymentStatus} />
      </div>
    </article>
  );
}
