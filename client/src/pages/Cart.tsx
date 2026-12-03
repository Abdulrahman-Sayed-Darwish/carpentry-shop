import { Helmet } from "react-helmet-async";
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

      <div className="mx-auto max-w-300 px-4 py-8">
        <h1 className="mb-6 text-3xl text-primary">السلة</h1>

        {lines.length === 0 ? (
          <EmptyState
            title="السلة فاضية"
            description="ضيف منتجات وارجع كمّل طلبك"
            action={
              <Link
                to={PATHS.products}
                className="inline-flex min-h-11 items-center rounded-field bg-primary px-6 font-bold text-surface hover:bg-primary-dark"
              >
                تصفّح المنتجات
              </Link>
            }
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <section aria-label="أصناف السلة">
              {hasError && (
                <div className="mb-4">
                  <ErrorState message="تعذّر تحميل بيانات بعض المنتجات" onRetry={refetch} />
                </div>
              )}

              <ul className="flex flex-col gap-4">
                {lines.map((line) => (
                  <li key={line.productId}>
                    <CartItemRow line={line} onQuantityChange={setQuantity} onRemove={removeItem} />
                  </li>
                ))}
              </ul>
            </section>

            <aside
              aria-label="ملخص الطلب"
              className="h-fit rounded-card border border-border bg-surface p-4"
            >
              <h2 className="mb-4 text-xl">ملخص الطلب</h2>

              <dl className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <dt className="text-muted">عدد القطع</dt>
                  <dd>{pieces}</dd>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <dt>المجموع</dt>
                  <dd className="text-primary">{formatPrice(total)}</dd>
                </div>
              </dl>

              <p className="mt-3 text-sm text-muted">
                الشحن يتحدد بعد التواصل، والدفع عند الاستلام. الإجمالي النهائي بيتأكد وقت تأكيد
                الطلب.
              </p>

              {canCheckout ? (
                <Link
                  to={PATHS.checkout}
                  className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-field bg-primary px-6 font-bold text-surface hover:bg-primary-dark"
                >
                  إتمام الطلب
                </Link>
              ) : (
                <>
                  <Button disabled className="mt-4 w-full" size="lg">
                    إتمام الطلب
                  </Button>
                  <p role="status" className="mt-2 text-sm text-warning">
                    {isLoading
                      ? "جاري مراجعة المنتجات..."
                      : "صلّح الأصناف اللي فيها تنبيه عشان تكمّل"}
                  </p>
                </>
              )}
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
