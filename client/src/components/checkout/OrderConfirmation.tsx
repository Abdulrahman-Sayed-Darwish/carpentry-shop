import { useEffect, useRef } from "react";
import { CircleCheck } from "lucide-react";
import { Link } from "react-router";
import { PATHS } from "@/routes/paths";
import type { Order } from "@/types/order.types";
import { formatPrice } from "@/utils/formatPrice";
import { formatOrderNumber } from "@/utils/formatOrder";
export default function OrderConfirmation({ order }: { order: Order }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the heading so screen readers announce the result right away
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="mx-auto max-w-xl px-4 py-12 text-center">
      <CircleCheck aria-hidden="true" size={56} className="mx-auto text-success" />

      <h1 ref={headingRef} tabIndex={-1} className="mt-4 text-3xl text-primary focus:outline-none">
        تم استلام طلبك
      </h1>

      <dl className="mt-6 flex flex-col gap-2 rounded-card border border-border bg-surface p-4">
        <div className="flex justify-between">
          <dt className="text-muted">رقم الطلب</dt>
          <dd>
            <bdi dir="ltr" className="font-bold">
              {formatOrderNumber(order.id)}
            </bdi>
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">الإجمالي</dt>
          <dd className="font-bold text-primary">{formatPrice(order.totalAmount)}</dd>
        </div>
      </dl>

      <p className="mt-4 text-muted">
        هنتواصل معاك على رقم التليفون لتأكيد الطلب وتحديد الشحن. الدفع عند الاستلام.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          to={PATHS.orders}
          className="inline-flex min-h-12 items-center justify-center rounded-field bg-primary px-6 font-bold text-surface hover:bg-primary-dark"
        >
          عرض طلباتي
        </Link>
        <Link
          to={PATHS.products}
          className="inline-flex min-h-12 items-center justify-center rounded-field border border-primary px-6 font-bold text-primary hover:bg-background"
        >
          كمّل التسوق
        </Link>
      </div>
    </div>
  );
}
