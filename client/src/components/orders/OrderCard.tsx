import { Link } from "react-router";
import { OrderStatusBadge } from "@/components/orders/OrderStatusBadge";
import { PATHS } from "@/routes/paths";
import type { Order } from "@/types/order.types";
import { formatDate, formatOrderNumber } from "@/utils/formatOrder";
import { formatPrice } from "@/utils/formatPrice";

export default function OrderCard({ order }: { order: Order }) {
  const pieces = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <article className="relative flex flex-col gap-2 rounded-card border border-border bg-surface p-4 transition-shadow focus-within:shadow-card-hover hover:shadow-card-hover">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg">
          {/* The link is stretched over the whole card, so the card is one click target */}
          <Link
            to={PATHS.orderDetails(order.id)}
            className="after:absolute after:inset-0 hover:text-primary"
          >
            طلب <bdi dir="ltr">{formatOrderNumber(order.id)}</bdi>
          </Link>
        </h2>
        <OrderStatusBadge status={order.status} />
      </div>

      <p className="text-sm text-muted">
        {formatDate(order.createdAt)} · {pieces} قطعة
      </p>
      <p className="font-bold text-primary">{formatPrice(order.totalAmount)}</p>
    </article>
  );
}
