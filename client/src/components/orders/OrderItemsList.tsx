import type { Order } from "@/types/order.types";
import { formatPrice } from "@/utils/formatPrice";

// Shared by the customer page and the admin page (display only)
export default function OrderItemsList({ order }: { order: Pick<Order, "items" | "totalAmount"> }) {
  return (
    <section
      aria-labelledby="items-heading"
      className="rounded-card border border-border bg-surface p-4"
    >
      <h2 id="items-heading" className="mb-4 text-xl">
        الأصناف
      </h2>
      <ul className="flex flex-col divide-y divide-border">
        {order.items.map((item) => (
          <li key={item.product} className="flex justify-between gap-4 py-3">
            <span>
              {item.name} × {item.quantity}
              <span className="block text-sm text-muted">{formatPrice(item.unitPrice)} للقطعة</span>
            </span>
            <span className="font-medium">{formatPrice(item.unitPrice * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 flex justify-between border-t border-border pt-4 text-lg font-bold">
        <span>الإجمالي</span>
        <span className="text-primary">{formatPrice(order.totalAmount)}</span>
      </p>
    </section>
  );
}
