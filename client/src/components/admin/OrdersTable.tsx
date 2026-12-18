import { Link } from "react-router";
import AdminOrderCard from "@/components/admin/AdminOrderCard";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/orders/OrderStatusBadge";
import { PATHS } from "@/routes/paths";
import type { AdminOrder } from "@/types/order.types";
import { formatDate, formatOrderNumber } from "@/utils/formatOrder";
import { formatPrice } from "@/utils/formatPrice";

const headerClass = "px-3 py-3 text-start font-medium text-muted";
const cellClass = "px-3 py-3 align-middle";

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
      <div className="hidden overflow-x-auto rounded-card border border-border bg-surface lg:block">
        <table className="w-full text-sm">
          <caption className="sr-only">قائمة الطلبات</caption>
          <thead className="border-b border-border bg-background">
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
          <tbody className="divide-y divide-border">
            {orders.map((order) => (
              <tr key={order.id}>
                <td className={cellClass}>
                  <Link
                    to={PATHS.adminOrderDetails(order.id)}
                    className="inline-flex min-h-11 items-center font-medium text-primary underline"
                  >
                    <bdi dir="ltr">{formatOrderNumber(order.id)}</bdi>
                  </Link>
                </td>
                <td className={cellClass}>{order.shippingAddress.name}</td>
                <td className={cellClass}>
                  {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                </td>
                <td className={cellClass}>{formatPrice(order.totalAmount)}</td>
                <td className={cellClass}>
                  <OrderStatusBadge status={order.status} />
                </td>
                <td className={cellClass}>
                  <PaymentStatusBadge status={order.paymentStatus} />
                </td>
                <td className={cellClass}>{formatDate(order.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
