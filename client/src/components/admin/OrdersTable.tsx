import { ArrowUpLeft } from "lucide-react";
import { Link } from "react-router";
import AdminOrderCard from "@/components/admin/AdminOrderCard";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/orders/OrderStatusBadge";
import { PATHS } from "@/routes/paths";
import type { AdminOrder } from "@/types/order.types";
import { formatDate, formatOrderNumber } from "@/utils/formatOrder";
import { formatPrice } from "@/utils/formatPrice";

const headerClass =
  "whitespace-nowrap px-4 py-3.5 text-start text-xs font-extrabold uppercase tracking-wider text-muted";
const cellClass = "whitespace-nowrap px-4 py-3.5 align-middle text-sm";

export default function OrdersTable({ orders }: { orders: AdminOrder[] }) {
  return (
    <>
      {/* Mobile: cards. display:none also removes it from the accessibility tree */}
      <ul className="flex flex-col gap-4 lg:hidden">
        {orders.map((order) => (
          <li key={order.id}>
            <AdminOrderCard order={order} />
          </li>
        ))}
      </ul>

      {/* Desktop: table, scrolls inside its own box if it ever gets too wide */}
      <div className="hidden overflow-hidden rounded-3xl border border-border bg-surface shadow-xs lg:block">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <caption className="sr-only">قائمة الطلبات</caption>
            <thead className="border-b border-border/80 bg-slate-50/80">
              <tr>
                <th scope="col" className={headerClass}>
                  رقم الطلب
                </th>
                <th scope="col" className={headerClass}>
                  العميل
                </th>
                <th scope="col" className={headerClass}>
                  القطع
                </th>
                <th scope="col" className={headerClass}>
                  الإجمالي
                </th>
                <th scope="col" className={headerClass}>
                  الحالة
                </th>
                <th scope="col" className={headerClass}>
                  الدفع
                </th>
                <th scope="col" className={headerClass}>
                  التاريخ
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {orders.map((order) => {
                const pieces = order.items.reduce((sum, item) => sum + item.quantity, 0);

                return (
                  <tr
                    key={order.id}
                    className="group transition-colors duration-150 hover:bg-primary/[0.025]"
                  >
                    <td className={cellClass}>
                      <Link
                        to={PATHS.adminOrderDetails(order.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-primary/10 px-3 py-1.5 font-mono text-xs font-extrabold text-primary ring-1 ring-primary/20 transition-all duration-150 ring-inset hover:bg-primary hover:text-surface"
                      >
                        <bdi dir="ltr">{formatOrderNumber(order.id)}</bdi>
                        <ArrowUpLeft aria-hidden="true" size={13} className="opacity-80" />
                      </Link>
                    </td>
                    <td className={`${cellClass} font-bold text-text`}>
                      {order.shippingAddress.name}
                    </td>
                    <td className={cellClass}>
                      <span className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-text tabular-nums">
                        {pieces}
                      </span>
                    </td>
                    <td className={`${cellClass} font-extrabold text-primary tabular-nums`}>
                      {formatPrice(order.totalAmount)}
                    </td>
                    <td className={cellClass}>
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className={cellClass}>
                      <PaymentStatusBadge status={order.paymentStatus} />
                    </td>
                    <td className={`${cellClass} text-xs font-medium text-muted`}>
                      {formatDate(order.createdAt)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
