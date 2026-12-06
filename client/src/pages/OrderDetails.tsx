import { Helmet } from "react-helmet-async";
import {
  ArrowRight,
  Banknote,
  Calendar,
  FileText,
  MapPin,
  Package,
  Phone,
  ShieldAlert,
  User,
} from "lucide-react";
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

      <div className="min-h-[82vh] bg-gradient-to-b from-primary/[0.03] via-slate-50/40 to-transparent">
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
            <section
              aria-labelledby="items-heading"
              className="overflow-hidden rounded-3xl border border-border bg-surface shadow-xs"
            >
              <div className="flex items-center justify-between border-b border-border/70 bg-gradient-to-l from-primary/[0.05] via-surface to-surface px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Package aria-hidden="true" size={17} />
                  </span>
                  <h2 id="items-heading" className="text-lg font-extrabold text-text">
                    الأصناف المطلوبة
                  </h2>
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-bold text-muted tabular-nums">
                  {order.items.length} {order.items.length === 1 ? "صنف" : "أصناف"}
                </span>
              </div>

              <div className="p-6">
                <ul className="divide-y divide-border/70">
                  {order.items.map((item) => (
                    <li
                      key={item.product}
                      className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-text">{item.name}</span>
                          <span className="inline-flex items-center rounded-lg bg-primary/10 px-2 py-0.5 text-xs font-extrabold text-primary tabular-nums">
                            × {item.quantity}
                          </span>
                        </div>
                        <span className="block text-xs font-medium text-muted tabular-nums">
                          سعر القطعة: {formatPrice(item.unitPrice)}
                        </span>
                      </div>

                      <span className="shrink-0 text-base font-extrabold text-text tabular-nums">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Receipt Total Footer */}
                <div className="mt-5 rounded-2xl border border-primary/15 bg-gradient-to-l from-primary/[0.06] via-slate-50/70 to-slate-50/70 p-4 sm:p-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="space-y-0.5">
                      <span className="block text-sm font-extrabold text-text sm:text-base">
                        الإجمالي الكلي
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                        <Banknote aria-hidden="true" size={14} className="text-primary" />
                        <span>الشحن يتحدد بعد التواصل، والدفع عند الاستلام</span>
                      </span>
                    </div>

                    <span className="text-2xl font-black tracking-tight text-primary tabular-nums sm:text-3xl">
                      {formatPrice(order.totalAmount)}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Shipping Details Card */}
            <section
              aria-labelledby="shipping-heading"
              className="rounded-3xl border border-border bg-surface p-6 shadow-xs sm:p-7"
            >
              <div className="mb-5 flex items-center gap-2.5 border-b border-border/70 pb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin aria-hidden="true" size={17} />
                </span>
                <h2 id="shipping-heading" className="text-lg font-extrabold text-text">
                  بيانات التوصيل والاستلام
                </h2>
              </div>

              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border/70 bg-slate-50/60 p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-muted">
                    <User aria-hidden="true" size={14} className="text-primary" />
                    <span>اسم المستلم</span>
                  </dt>
                  <dd className="mt-1.5 text-sm font-bold text-text sm:text-base">
                    {order.shippingAddress.name}
                  </dd>
                </div>

                <div className="rounded-2xl border border-border/70 bg-slate-50/60 p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-muted">
                    <Phone aria-hidden="true" size={14} className="text-primary" />
                    <span>رقم التليفون</span>
                  </dt>
                  <dd className="mt-1.5">
                    <bdi
                      dir="ltr"
                      className="inline-block rounded-lg bg-surface px-2.5 py-0.5 font-mono text-sm font-bold text-text ring-1 ring-border ring-inset"
                    >
                      {order.shippingAddress.phone}
                    </bdi>
                  </dd>
                </div>

                <div className="rounded-2xl border border-border/70 bg-slate-50/60 p-4 sm:col-span-2">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-muted">
                    <MapPin aria-hidden="true" size={14} className="text-primary" />
                    <span>عنوان التوصيل بالتفصيل</span>
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed font-semibold text-text">
                    {order.shippingAddress.address}
                  </dd>
                </div>

                {order.notes && (
                  <div className="rounded-2xl border border-border/70 bg-slate-50/60 p-4 sm:col-span-2">
                    <dt className="flex items-center gap-1.5 text-xs font-semibold text-muted">
                      <FileText aria-hidden="true" size={14} className="text-primary" />
                      <span>ملاحظات إضافية</span>
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed whitespace-pre-line text-text/90">
                      {order.notes}
                    </dd>
                  </div>
                )}
              </dl>
            </section>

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
              <aside className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/[0.04] px-5 py-4 text-xs leading-relaxed text-text sm:text-sm">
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
