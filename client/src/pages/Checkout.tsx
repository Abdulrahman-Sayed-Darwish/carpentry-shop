import { useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  Package,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { Link } from "react-router";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import OrderConfirmation from "@/components/checkout/OrderConfirmation";
import EmptyState from "@/components/common/EmptyState";
import { siteConfig } from "@/config/siteConfig";
import { useCartLines } from "@/hooks/useCartLines";
import { PATHS } from "@/routes/paths";
import type { Order } from "@/types/order.types";
import { formatPrice } from "@/utils/formatPrice";

export default function Checkout() {
  const { lines, isLoading, hasError, hasProblem, total } = useCartLines();
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const canSubmit = !isLoading && !hasError && !hasProblem;
  const validLines = lines.filter((line) => line.product);

  let content;
  if (placedOrder) {
    content = (
      <div className="min-h-[80vh] bg-gradient-to-b from-primary/[0.04] via-slate-50/40 to-transparent">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-10">
            <OrderConfirmation order={placedOrder} />
          </div>
        </div>
      </div>
    );
  } else if (lines.length === 0) {
    content = (
      <div className="min-h-[75vh] bg-gradient-to-b from-primary/[0.03] via-slate-50/40 to-transparent">
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="rounded-3xl border border-border bg-surface p-8 shadow-xs sm:p-12">
            <EmptyState
              title="السلة فاضية"
              description="ضيف منتجات الأول عشان تكمّل الطلب"
              action={
                <Link
                  to={PATHS.products}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-primary px-7 text-sm font-extrabold text-surface shadow-sm transition-all duration-200 hover:bg-primary-dark hover:shadow-md active:scale-[0.99]"
                >
                  <Package aria-hidden="true" size={17} />
                  <span>تصفّح المنتجات</span>
                </Link>
              }
            />
          </div>
        </div>
      </div>
    );
  } else {
    content = (
      <div className="min-h-[82vh] bg-gradient-to-b from-primary/[0.03] via-slate-50/40 to-transparent">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
          {/* Top Navigation & Checkout Progress */}
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-border/80 pb-6 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <Link
                to={PATHS.cart}
                className="group inline-flex items-center gap-1.5 text-xs font-bold text-muted transition-colors hover:text-primary sm:text-sm"
              >
                <ArrowRight
                  aria-hidden="true"
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
                <span>الرجوع للسلة</span>
              </Link>

              <h1 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl lg:text-4xl">
                إتمام الطلب
              </h1>
              <p className="text-sm text-muted">
                أدخل بيانات التوصيل والتواصل لتأكيد طلبك والدفع عند الاستلام
              </p>
            </div>

            {/* Subtle Step Indicator */}
            <ol
              aria-label="خطوات الطلب"
              className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface/90 px-4 py-2.5 text-xs font-semibold shadow-2xs"
            >
              <li className="flex items-center gap-1.5 text-success">
                <CheckCircle2 aria-hidden="true" size={15} />
                <span>السلة</span>
              </li>
              <li aria-hidden="true" className="text-border">
                /
              </li>
              <li
                aria-current="step"
                className="flex items-center gap-1.5 font-extrabold text-primary"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[11px] text-surface">
                  2
                </span>
                <span>بيانات التوصيل</span>
              </li>
              <li aria-hidden="true" className="text-border">
                /
              </li>
              <li className="text-muted">التأكيد</li>
            </ol>
          </div>

          {/* Main Checkout Grid */}
          <div className="grid items-start gap-7 lg:grid-cols-[1fr_380px] xl:gap-9">
            {/* Left / Main Form Column */}
            <div className="min-w-0 space-y-5">
              {!canSubmit && (
                <div
                  role="status"
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-warning/35 bg-warning/10 px-4 py-3.5 text-xs font-semibold text-warning sm:text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <AlertTriangle aria-hidden="true" size={18} className="shrink-0" />
                    <span>
                      {isLoading
                        ? "جاري مراجعة توافر وأسعار المنتجات..."
                        : "في منتجات محتاجة تعديل في الكمية أو التوافر قبل إتمام الطلب."}
                    </span>
                  </div>

                  {!isLoading && (
                    <Link
                      to={PATHS.cart}
                      className="inline-flex items-center gap-1 rounded-xl bg-white/90 px-3 py-1.5 text-xs font-extrabold text-primary shadow-2xs transition-colors hover:bg-white"
                    >
                      <span>راجع السلة</span>
                      <ArrowLeft aria-hidden="true" size={13} />
                    </Link>
                  )}
                </div>
              )}

              <div className="rounded-3xl border border-border bg-surface p-6 shadow-xs sm:p-8">
                <CheckoutForm canSubmit={canSubmit} onSuccess={setPlacedOrder} />
              </div>
            </div>

            {/* Sticky Order Summary Sidebar */}
            <aside
              aria-label="ملخص الطلب"
              className="overflow-hidden rounded-3xl border border-border bg-surface shadow-xs lg:sticky lg:top-24"
            >
              {/* Summary Header */}
              <div className="flex items-center justify-between border-b border-border/70 bg-gradient-to-l from-primary/[0.05] via-surface to-surface px-6 py-4">
                <div className="flex items-center gap-2">
                  <ShoppingBag aria-hidden="true" size={18} className="text-primary" />
                  <h2 className="text-lg font-extrabold text-text">ملخص الطلب</h2>
                </div>
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary tabular-nums">
                  {validLines.length} {validLines.length === 1 ? "صنف" : "أصناف"}
                </span>
              </div>

              <div className="space-y-5 p-6">
                {/* Items List */}
                <ul className="max-h-72 divide-y divide-border/60 overflow-y-auto pe-1">
                  {validLines.map((line) => (
                    <li
                      key={line.productId}
                      className="flex items-start justify-between gap-3 py-3 text-sm first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 font-semibold text-text">{line.product?.name}</p>
                        <span className="mt-0.5 inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-muted tabular-nums">
                          الكمية: {line.quantity}
                        </span>
                      </div>

                      {line.status === "ok" && line.product && (
                        <span className="shrink-0 font-bold text-text tabular-nums">
                          {formatPrice(line.product.price * line.quantity)}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>

                {/* Shipping & Total Breakdown */}
                <div className="space-y-3 border-t border-dashed border-border pt-4">
                  <div className="flex items-center justify-between text-xs font-medium text-muted sm:text-sm">
                    <span className="flex items-center gap-1.5">
                      <Truck aria-hidden="true" size={15} className="text-primary/80" />
                      <span>تكلفة الشحن</span>
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-text">
                      تُحدد عند التواصل
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between pt-1">
                    <span className="text-base font-bold text-text">المجموع التقديري</span>
                    <span className="text-2xl font-black tracking-tight text-primary tabular-nums">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                {/* Cash on Delivery Info Box */}
                <div className="space-y-1.5 rounded-2xl border border-border/70 bg-slate-50/70 p-4 text-xs leading-relaxed text-muted">
                  <div className="flex items-center gap-2 font-bold text-text">
                    <Banknote aria-hidden="true" size={15} className="shrink-0 text-primary" />
                    <span>الدفع عند الاستلام</span>
                  </div>
                  <p>
                    الشحن يتحدد بعد التواصل، والدفع عند الاستلام. الإجمالي النهائي بيتأكد وقت تأكيد
                    الطلب.
                  </p>
                </div>

                {/* Trust Footer */}
                <div className="flex items-center justify-center gap-1.5 border-t border-border/60 pt-3.5 text-[11px] font-medium text-muted">
                  <ShieldCheck aria-hidden="true" size={14} className="text-primary" />
                  <span>بياناتك محمية ومراجعة الطلب تتم هاتفياً</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`إتمام الطلب | ${siteConfig.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      {content}
    </>
  );
}
