import { useState } from "react";
import { Helmet } from "react-helmet-async";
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

  let content;
  if (placedOrder) {
    content = <OrderConfirmation order={placedOrder} />;
  } else if (lines.length === 0) {
    content = (
      <div className="mx-auto max-w-300 px-4 py-8">
        <EmptyState
          title="السلة فاضية"
          description="ضيف منتجات الأول عشان تكمّل الطلب"
          action={
            <Link to={PATHS.products} className="font-medium text-primary underline">
              تصفّح المنتجات
            </Link>
          }
        />
      </div>
    );
  } else {
    content = (
      <div className="mx-auto max-w-300 px-4 py-8">
        <h1 className="mb-6 text-3xl text-primary">إتمام الطلب</h1>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div>
            {!canSubmit && (
              <p
                role="status"
                className="mb-4 rounded-field border border-warning p-3 text-sm text-warning"
              >
                {isLoading ? "جاري مراجعة المنتجات..." : "في منتجات محتاجة تعديل. "}
                {!isLoading && (
                  <Link to={PATHS.cart} className="font-medium underline">
                    راجع السلة
                  </Link>
                )}
              </p>
            )}
            <CheckoutForm canSubmit={canSubmit} onSuccess={setPlacedOrder} />
          </div>

          <aside
            aria-label="ملخص الطلب"
            className="h-fit rounded-card border border-border bg-surface p-4"
          >
            <h2 className="mb-4 text-xl">ملخص الطلب</h2>

            <ul className="flex flex-col gap-2">
              {lines
                .filter((line) => line.product)
                .map((line) => (
                  <li key={line.productId} className="flex justify-between gap-2 text-sm">
                    <span>
                      {line.product?.name} × {line.quantity}
                    </span>
                    {line.status === "ok" && line.product && (
                      <span>{formatPrice(line.product.price * line.quantity)}</span>
                    )}
                  </li>
                ))}
            </ul>

            <p className="mt-4 flex justify-between border-t border-border pt-4 text-lg font-bold">
              <span>المجموع</span>
              <span className="text-primary">{formatPrice(total)}</span>
            </p>

            <p className="mt-3 text-sm text-muted">
              الشحن يتحدد بعد التواصل، والدفع عند الاستلام. الإجمالي النهائي بيتأكد وقت تأكيد الطلب.
            </p>
          </aside>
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
