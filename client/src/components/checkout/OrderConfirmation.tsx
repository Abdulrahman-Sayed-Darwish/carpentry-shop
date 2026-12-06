import { useEffect, useRef } from "react";
import { ArrowLeft, Banknote, CircleCheck, Package, PhoneCall } from "lucide-react";
import { Link } from "react-router";
import { PATHS } from "@/routes/paths";
import type { Order } from "@/types/order.types";
import { formatOrderNumber } from "@/utils/formatOrder";
import { formatPrice } from "@/utils/formatPrice";

export default function OrderConfirmation({ order }: { order: Order }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the heading so screen readers announce the result right away
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const number = formatOrderNumber(order.id);

  return (
    <div className="mx-auto max-w-xl text-center">
      {/* Success Icon Halo */}
      <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-success/10 ring-8 ring-success/5">
        <CircleCheck aria-hidden="true" size={44} className="text-success" />
      </div>

      {/* Confirmation Heading & Subtitle */}
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="text-2xl font-extrabold tracking-tight text-primary focus:outline-none sm:text-3xl"
      >
        تم استلام طلبك بنجاح
      </h1>

      <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        شكراً لثقتك فينا! طلبك اتسجل عندنا بنجاح وجاري مراجعته للبدء في التجهيز.
      </p>

      {/* Receipt Summary Card */}
      <div className="mt-7 overflow-hidden rounded-2xl border border-border bg-slate-50/60 text-start shadow-2xs">
        {/* Order Number Banner */}
        <div className="flex items-center justify-between border-b border-dashed border-border bg-surface px-5 py-4">
          <span className="text-xs font-semibold text-muted">رقم مرجع الطلب</span>
          <bdi
            dir="ltr"
            className="rounded-lg bg-primary/10 px-3 py-1 font-mono text-base font-extrabold tracking-wider text-primary ring-1 ring-primary/20 ring-inset"
          >
            {number}
          </bdi>
        </div>

        {/* Order Amount & Payment Details */}
        <dl className="divide-y divide-border/60 px-5 py-2 text-sm">
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="font-semibold text-muted">الإجمالي التقديري</dt>
            <dd className="text-xl font-black tracking-tight text-primary tabular-nums">
              {formatPrice(order.totalAmount)}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="flex items-center gap-1.5 text-muted">
              <Banknote aria-hidden="true" size={15} className="text-primary/80" />
              <span>طريقة الدفع</span>
            </dt>
            <dd className="rounded-md bg-white px-2.5 py-0.5 text-xs font-bold text-text ring-1 ring-border ring-inset">
              الدفع عند الاستلام
            </dd>
          </div>
        </dl>
      </div>

      {/* Next Steps Notice */}
      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-border/80 bg-surface px-4 py-3.5 text-start text-xs leading-relaxed text-muted sm:text-sm">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <PhoneCall aria-hidden="true" size={15} />
        </span>
        <p>هنتواصل معاك على رقم التليفون المسجل لتأكيد تفاصيل الطلب وتحديد تكلفة وموعد الشحن.</p>
      </div>

      {/* Primary & Secondary Actions */}
      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          to={PATHS.orders}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-extrabold text-surface shadow-sm transition-all duration-200 hover:bg-primary-dark hover:shadow-md active:scale-[0.99]"
        >
          <Package aria-hidden="true" size={17} />
          <span>عرض طلباتي</span>
        </Link>

        <Link
          to={PATHS.products}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/[0.04] px-6 text-sm font-bold text-primary transition-all duration-200 hover:border-primary hover:bg-primary hover:text-surface active:scale-[0.99]"
        >
          <span>كمّل التسوق</span>
          <ArrowLeft aria-hidden="true" size={16} />
        </Link>
      </div>
    </div>
  );
}
