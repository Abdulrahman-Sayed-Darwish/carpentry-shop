import { Helmet } from "react-helmet-async";
import { ArrowRight, Calendar, CreditCard, RefreshCw, SlidersHorizontal } from "lucide-react";
import { Link, useParams } from "react-router";
import { OrderPaymentControl } from "@/components/admin/OrderPaymentControl";
import { OrderStatusControl } from "@/components/admin/OrderStatusControl";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import OrderItemsList from "@/components/orders/OrderItemsList";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/orders/OrderStatusBadge";
import ShippingInfo from "@/components/orders/ShippingInfo";
import Skeleton from "@/components/ui/Skeleton";
import { siteConfig } from "@/config/siteConfig";
import { useOrder } from "@/hooks/useOrders";
import { PATHS } from "@/routes/paths";
import { isNotFoundError } from "@/utils/errors";
import { formatDate, formatOrderNumber } from "@/utils/formatOrder";

export default function AdminOrderDetails() {
  const { id } = useParams();
  const { data: order, isLoading, isError, error, refetch } = useOrder(id);

  if (isLoading) {
    return (
      <div role="status" className="space-y-6">
        <span className="sr-only">جاري التحميل...</span>
        <Skeleton className="h-9 w-36 rounded-xl" />
        <div className="flex flex-wrap items-center gap-3">
          <Skeleton className="h-10 w-52 rounded-xl" />
          <Skeleton className="h-7 w-24 rounded-full" />
          <Skeleton className="h-7 w-24 rounded-full" />
        </div>
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <Skeleton className="h-64 w-full rounded-3xl" />
            <Skeleton className="h-48 w-full rounded-3xl" />
          </div>
          <Skeleton className="h-80 w-full rounded-3xl" />
        </div>
      </div>
    );
  }

  if (isError && isNotFoundError(error)) {
    return (
      <div className="rounded-3xl border border-border bg-surface p-8 shadow-xs sm:p-12">
        <EmptyState
          title="الطلب غير موجود"
          action={
            <Link
              to={PATHS.adminOrders}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-surface shadow-xs transition-opacity hover:opacity-90"
            >
              <ArrowRight aria-hidden="true" size={16} />
              <span>ارجع لقايمة الطلبات</span>
            </Link>
          }
        />
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="rounded-3xl border border-border bg-surface p-8 shadow-xs">
        <ErrorState onRetry={() => refetch()} />
      </div>
    );
  }

  const number = formatOrderNumber(order.id);

  return (
    <>
      <Helmet>
        <title>{`طلب ${number} | لوحة التحكم | ${siteConfig.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="space-y-7">
        {/* Breadcrumb Navigation */}
        <nav aria-label="مسار الصفحة">
          <Link
            to={PATHS.adminOrders}
            className="group inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-bold text-muted shadow-2xs transition-all duration-200 hover:border-primary/35 hover:text-primary sm:text-sm"
          >
            <ArrowRight
              aria-hidden="true"
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
            <span>الرجوع لقايمة الطلبات</span>
          </Link>
        </nav>

        {/* Page Header Card */}
        <header className="rounded-3xl border border-border bg-gradient-to-l from-primary/[0.04] via-surface to-surface p-6 shadow-2xs sm:p-7">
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

            <div className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-slate-50/80 px-3.5 py-2 text-xs font-medium text-muted">
              <Calendar aria-hidden="true" size={14} className="text-primary" />
              <span>تاريخ الطلب:</span>
              <time className="font-bold text-text">{formatDate(order.createdAt)}</time>
            </div>
          </div>
        </header>

        {/* Main Content + Sticky Admin Controls */}
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_350px] xl:gap-8">
          {/* Left Column: Order Items & Shipping Info */}
          <div className="flex min-w-0 flex-col gap-6">
            <OrderItemsList order={order} />
            <ShippingInfo order={order} />
          </div>

          {/* Right Column: Sticky Admin Action Panel */}
          <aside
            aria-label="إجراءات الطلب"
            className="overflow-hidden rounded-3xl border border-border bg-surface shadow-xs lg:sticky lg:top-24"
          >
            {/* Panel Header */}
            <div className="flex items-center gap-2.5 border-b border-border/70 bg-gradient-to-l from-primary/[0.05] via-surface to-surface px-6 py-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <SlidersHorizontal aria-hidden="true" size={16} />
              </span>
              <div>
                <h2 className="text-base font-extrabold text-text">إدارة الطلب</h2>
                <p className="text-[11px] font-medium text-muted">تحديث حالة التنفيذ والتحصيل</p>
              </div>
            </div>

            <div className="space-y-6 p-6">
              {/* Order Status Control */}
              <section aria-labelledby="status-heading" className="space-y-3">
                <div className="flex items-center gap-2">
                  <RefreshCw aria-hidden="true" size={15} className="text-primary" />
                  <h3 id="status-heading" className="text-sm font-extrabold text-text">
                    حالة الطلب
                  </h3>
                </div>
                <div className="rounded-2xl border border-border/70 bg-slate-50/60 p-4">
                  <OrderStatusControl id={order.id} status={order.status} />
                </div>
              </section>

              {/* Payment Control */}
              <section
                aria-labelledby="payment-heading"
                className="space-y-3 border-t border-border/70 pt-6"
              >
                <div className="flex items-center gap-2">
                  <CreditCard aria-hidden="true" size={15} className="text-primary" />
                  <h3 id="payment-heading" className="text-sm font-extrabold text-text">
                    حالة الدفع
                  </h3>
                </div>
                <div className="rounded-2xl border border-border/70 bg-slate-50/60 p-4">
                  <OrderPaymentControl
                    id={order.id}
                    status={order.status}
                    paymentStatus={order.paymentStatus}
                  />
                </div>
              </section>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
