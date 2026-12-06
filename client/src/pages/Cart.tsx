import { Helmet } from "react-helmet-async";
import {
  AlertCircle,
  ArrowLeft,
  Banknote,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import { Link } from "react-router";
import CartItemRow from "@/components/common/CartItemRow";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/config/siteConfig";
import { useCartLines } from "@/hooks/useCartLines";
import { PATHS } from "@/routes/paths";
import { useCartCount, useCartStore } from "@/store/cart.store";
import { formatPrice } from "@/utils/formatPrice";

export default function Cart() {
  const { lines, isLoading, hasError, hasProblem, total, refetch } = useCartLines();
  const pieces = useCartCount();
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const canCheckout = !isLoading && !hasError && !hasProblem;

  return (
    <>
      <Helmet>
        <title>{`السلة | ${siteConfig.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-[80vh] bg-gradient-to-b from-primary/[0.03] via-slate-50/40 to-transparent">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
          {/* Page Header */}
          <header className="mb-8 flex flex-col justify-between gap-4 border-b border-border/80 pb-6 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl lg:text-4xl">
                  سلة التسوق
                </h1>
                {pieces > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary tabular-nums ring-1 ring-primary/20 ring-inset">
                    <ShoppingBag aria-hidden="true" size={13} />
                    <span>
                      {pieces} {pieces === 1 ? "قطعة" : "قطع"}
                    </span>
                  </span>
                )}
              </div>
              <p className="text-sm text-muted">راجع القطع المختارة وعدّل الكميات قبل تأكيد طلبك</p>
            </div>

            <Link
              to={PATHS.products}
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-bold text-text shadow-2xs transition-all duration-200 hover:border-primary/40 hover:text-primary sm:text-sm"
            >
              <span>متابعة التسوق</span>
              <ArrowLeft aria-hidden="true" size={15} />
            </Link>
          </header>

          {lines.length === 0 ? (
            <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-surface p-8 shadow-xs sm:p-12">
              <EmptyState
                title="السلة فاضية"
                description="ضيف منتجات وارجع كمّل طلبك"
                action={
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Link
                      to={PATHS.products}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-primary px-7 text-sm font-extrabold text-surface shadow-sm transition-all duration-200 hover:bg-primary-dark hover:shadow-md active:scale-[0.99]"
                    >
                      <Package aria-hidden="true" size={17} />
                      <span>تصفّح المنتجات</span>
                    </Link>

                    <Link
                      to={PATHS.customRequest}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-border bg-surface px-6 text-sm font-bold text-text transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <Sparkles aria-hidden="true" size={16} className="text-primary" />
                      <span>اطلب تصميم مخصوص</span>
                    </Link>
                  </div>
                }
              />
            </div>
          ) : (
            <div className="grid items-start gap-7 lg:grid-cols-[1fr_380px] xl:gap-9">
              {/* Cart Items List */}
              <section aria-label="أصناف السلة" className="min-w-0 space-y-4">
                {hasError && (
                  <div className="rounded-2xl border border-danger/30 bg-surface p-4 shadow-2xs">
                    <ErrorState message="تعذّر تحميل بيانات بعض المنتجات" onRetry={refetch} />
                  </div>
                )}

                <ul className="flex flex-col gap-4">
                  {lines.map((line) => (
                    <li
                      key={line.productId}
                      className="transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <CartItemRow
                        line={line}
                        onQuantityChange={setQuantity}
                        onRemove={removeItem}
                      />
                    </li>
                  ))}
                </ul>
              </section>

              {/* Sticky Order Summary Card */}
              <aside
                aria-label="ملخص الطلب"
                className="overflow-hidden rounded-3xl border border-border bg-surface shadow-xs lg:sticky lg:top-24"
              >
                {/* Summary Header */}
                <div className="border-b border-border/70 bg-gradient-to-l from-primary/[0.05] via-surface to-surface px-6 py-4">
                  <h2 className="text-lg font-extrabold text-text sm:text-xl">ملخص الطلب</h2>
                </div>

                <div className="space-y-5 p-6">
                  {/* Totals Breakdown */}
                  <dl className="space-y-3 text-sm">
                    <div className="flex items-center justify-between text-muted">
                      <dt className="flex items-center gap-2">
                        <Package aria-hidden="true" size={15} className="text-primary/80" />
                        <span>إجمالي عدد القطع</span>
                      </dt>
                      <dd className="font-bold text-text tabular-nums">
                        {pieces} {pieces === 1 ? "قطعة" : "قطع"}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between text-muted">
                      <dt className="flex items-center gap-2">
                        <Truck aria-hidden="true" size={15} className="text-primary/80" />
                        <span>تكلفة الشحن</span>
                      </dt>
                      <dd className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-text">
                        تُحدد عند التواصل
                      </dd>
                    </div>

                    <div className="border-t border-dashed border-border pt-3.5">
                      <div className="flex items-baseline justify-between">
                        <dt className="text-base font-bold text-text">المجموع التقديري</dt>
                        <dd className="text-2xl font-black tracking-tight text-primary tabular-nums">
                          {formatPrice(total)}
                        </dd>
                      </div>
                    </div>
                  </dl>

                  {/* Payment & Shipping Info Box */}
                  <div className="space-y-2 rounded-2xl border border-border/70 bg-slate-50/70 p-4 text-xs leading-relaxed text-muted">
                    <div className="flex items-center gap-2 font-bold text-text">
                      <Banknote aria-hidden="true" size={15} className="shrink-0 text-primary" />
                      <span>الدفع عند الاستلام</span>
                    </div>
                    <p>
                      الشحن يتحدد بعد التواصل، والدفع عند الاستلام. الإجمالي النهائي بيتأكد وقت
                      تأكيد الطلب.
                    </p>
                  </div>

                  {/* Checkout CTA */}
                  <div className="pt-1">
                    {canCheckout ? (
                      <Link
                        to={PATHS.checkout}
                        className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-base font-extrabold text-surface shadow-sm transition-all duration-200 hover:bg-primary-dark hover:shadow-md active:scale-[0.99]"
                      >
                        <span>إتمام الطلب</span>
                        <ArrowLeft aria-hidden="true" size={18} />
                      </Link>
                    ) : (
                      <div className="space-y-2.5">
                        <Button
                          disabled
                          className="min-h-13 w-full rounded-2xl opacity-75"
                          size="lg"
                        >
                          إتمام الطلب
                        </Button>
                        <div
                          role="status"
                          className="flex items-start gap-2 rounded-xl border border-warning/30 bg-warning/10 px-3.5 py-2.5 text-xs font-semibold text-warning"
                        >
                          <AlertCircle aria-hidden="true" size={15} className="mt-0.5 shrink-0" />
                          <span>
                            {isLoading
                              ? "جاري مراجعة المنتجات..."
                              : "صلّح الأصناف اللي فيها تنبيه عشان تكمّل"}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Trust Footer Note */}
                  <div className="flex items-center justify-center gap-1.5 border-t border-border/60 pt-3.5 text-[11px] font-medium text-muted">
                    <ShieldCheck aria-hidden="true" size={14} className="text-primary" />
                    <span>مراجعة وتأكيد الطلب هاتفياً قبل بدء الشحن</span>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
