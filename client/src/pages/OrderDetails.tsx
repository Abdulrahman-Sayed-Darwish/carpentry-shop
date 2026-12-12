import { Helmet } from "react-helmet-async";
import { ArrowRight, Calendar, ShieldAlert } from "lucide-react";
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
import OrderItemsList from "@/components/orders/OrderItemsList";
import ShippingInfo from "@/components/orders/ShippingInfo";

export default function OrderDetails() {
  const { id } = useParams();
  const { data: order, isLoading, isError, error, refetch } = useOrder(id);

  if (isLoading) {
    return (
      <div role="status" className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <span className="sr-only">جاري التحميل...</span>
        <Skeleton className="h-9 w-32 rounded-xl" />
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Skeleton className="h-10 w-52 rounded-xl" />
          <Skeleton className="h-7 w-24 rounded-full" />
          <Skeleton className="h-7 w-24 rounded-full" />
        </div>
        <Skeleton className="mt-3 h-5 w-44 rounded-lg" />
        <Skeleton className="mt-8 h-64 w-full rounded-3xl" />
        <Skeleton className="mt-6 h-52 w-full rounded-3xl" />
      </div>
    );
  }

  if (isError && isNotFoundError(error)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-border bg-surface p-8 shadow-xs sm:p-12">
          <EmptyState
            title="الطلب غير موجود"
            action={
              <Link
                to={PATHS.orders}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-surface shadow-xs transition-opacity hover:opacity-90"
              >
                <ArrowRight aria-hidden="true" size={16} />
                <span>ارجع لطلباتي</span>
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-border bg-surface p-8 shadow-xs">
          <ErrorState onRetry={() => refetch()} />
        </div>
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

      <div className="min-h-[82vh] bg-linear-to-b from-primary/3 via-slate-50/40 to-transparent">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
          {/* Breadcrumb Navigation */}
          <nav aria-label="مسار الصفحة" className="mb-6">
            <Link
              to={PATHS.orders}
              className="group inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-bold text-muted shadow-2xs transition-all duration-200 hover:border-primary/35 hover:text-primary sm:text-sm"
            >
              <ArrowRight
                aria-hidden="true"
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
              <span>الرجوع لطلباتي</span>
            </Link>
          </nav>

          {/* Page Header */}
          <header className="mb-8 border-b border-border/80 pb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
                  طلب{" "}
                  <bdi
                    dir="ltr"
                    className="rounded-xl bg-primary/10 px-3 py-0.5 font-mono text-xl ring-1 ring-primary/20 ring-inset sm:text-2xl"
                  >
                    {number}
                  </bdi>
                </h1>

                <div className="flex flex-wrap items-center gap-2">
                  <OrderStatusBadge status={order.status} />
                  <PaymentStatusBadge status={order.paymentStatus} />
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-surface px-3.5 py-1.5 text-xs font-medium text-muted shadow-2xs">
                <Calendar aria-hidden="true" size={14} className="text-primary" />
                <span>تاريخ الطلب:</span>
                <time className="font-bold text-text">{formatDate(order.createdAt)}</time>
              </div>
            </div>
          </header>

          <div className="space-y-6">
            {/* Order Items & Receipt Total Card */}
            <OrderItemsList order={order} />
            <div className="mt-6">
              {/* Shipping Details Card */}

              <ShippingInfo order={order} />
            </div>

            {/* Status-based Actions / Alerts */}
            {order.status === "pending" && (
              <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-border bg-surface p-5 shadow-2xs sm:flex-row sm:items-center sm:p-6">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-text">هل ترغب في إلغاء هذا الطلب؟</p>
                  <p className="text-xs text-muted">
                    يمكنك إلغاء الطلب مباشرة طالما لم يتم تأكيده بعد.
                  </p>
                </div>
                <CancelOrder orderId={order.id} />
              </div>
            )}

            {(order.status === "confirmed" || order.status === "in-progress") && (
              <aside className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/4 px-5 py-4 text-xs leading-relaxed text-text sm:text-sm">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <ShieldAlert aria-hidden="true" size={14} />
                </span>
                <p>
                  الطلب اتأكّد وجاري العمل عليه، ولو عايز تعدّل أي تفاصيل أو تلغيه تواصل معانا مباشرة
                  على واتساب.
                </p>
              </aside>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
