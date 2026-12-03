import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import CancelOrder from "@/components/orders/CancelOrder";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/orders/OrderStatusBadge";
import Skeleton from "@/components/ui/Skeleton";
import { siteConfig } from "@/config/siteConfig";
import { useOrder } from "@/hooks/useOrders";
import { PATHS } from "@/routes/paths";
import { isNotFoundError } from "@/utils/errors";
import { formatDate, formatOrderNumber } from "@/utils/formatOrder";
import { formatPrice } from "@/utils/formatPrice";

export default function OrderDetails() {
  const { id } = useParams();
  const { data: order, isLoading, isError, error, refetch } = useOrder(id);

  if (isLoading) {
    return (
      <div role="status" className="mx-auto max-w-3xl px-4 py-8">
        <span className="sr-only">جاري التحميل...</span>
        <Skeleton className="h-10 w-1/2" />
        <Skeleton className="mt-6 h-48 w-full" />
      </div>
    );
  }

  if (isError && isNotFoundError(error)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <EmptyState
          title="الطلب غير موجود"
          action={
            <Link to={PATHS.orders} className="font-medium text-primary underline">
              ارجع لطلباتي
            </Link>
          }
        />
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <ErrorState onRetry={() => refetch()} />
      </div>
    );
  }

  const number = formatOrderNumber(order.id);

  return (
    <>
      <Helmet>
        <title>{`طلب ${number} | ${siteConfig.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="mx-auto max-w-3xl px-4 py-8">
        <nav aria-label="مسار الصفحة" className="mb-6 text-sm text-muted">
          <Link to={PATHS.orders} className="hover:text-primary">
            طلباتي
          </Link>
        </nav>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl text-primary">
            طلب <bdi dir="ltr">{number}</bdi>
          </h1>
          <OrderStatusBadge status={order.status} />
          <PaymentStatusBadge status={order.paymentStatus} />
        </div>
        <p className="mb-6 text-muted">تاريخ الطلب: {formatDate(order.createdAt)}</p>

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
                  <span className="block text-sm text-muted">
                    {formatPrice(item.unitPrice)} للقطعة
                  </span>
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

        <section
          aria-labelledby="shipping-heading"
          className="mt-6 rounded-card border border-border bg-surface p-4"
        >
          <h2 id="shipping-heading" className="mb-4 text-xl">
            بيانات التوصيل
          </h2>
          <dl className="flex flex-col gap-2">
            <div className="flex gap-2">
              <dt className="font-medium">الاسم:</dt>
              <dd>{order.shippingAddress.name}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium">التليفون:</dt>
              <dd>
                <bdi dir="ltr">{order.shippingAddress.phone}</bdi>
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium">العنوان:</dt>
              <dd>{order.shippingAddress.address}</dd>
            </div>
            {order.notes && (
              <div className="flex gap-2">
                <dt className="font-medium">ملاحظات:</dt>
                <dd>{order.notes}</dd>
              </div>
            )}
          </dl>
        </section>

        <p className="mt-4 text-sm text-muted">الشحن يتحدد بعد التواصل، والدفع عند الاستلام.</p>

        {order.status === "pending" && (
          <div className="mt-6">
            <CancelOrder orderId={order.id} />
          </div>
        )}
        {(order.status === "confirmed" || order.status === "in-progress") && (
          <p className="mt-6 text-sm text-muted">
            الطلب اتأكّد، ولو عايز تعدّل أو تلغي تواصل معانا على واتساب.
          </p>
        )}
      </div>
    </>
  );
}
