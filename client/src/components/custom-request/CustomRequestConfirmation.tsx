import { useEffect, useRef } from "react";
import { ArrowLeft, CircleCheck, MessageCircle, Plus } from "lucide-react";
import { Link } from "react-router";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/config/siteConfig";
import { PATHS } from "@/routes/paths";
import type { CustomRequest } from "@/types/customRequest.types";
import { formatDimensions } from "@/utils/formatDimensions";
import { formatOrderNumber } from "@/utils/formatOrder";

interface CustomRequestConfirmationProps {
  request: CustomRequest;
  onReset: () => void;
}

export default function CustomRequestConfirmation({
  request,
  onReset,
}: CustomRequestConfirmationProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the heading so screen readers announce the result right away
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  // Same short number format as orders (last 6 characters of the id)
  const number = formatOrderNumber(request.id);
  const dimensions = formatDimensions(request.dimensions);
  const isGuest = request.user === null;

  const whatsappText = encodeURIComponent(`مرحبًا، بعتّ طلب تصنيع مخصوص رقم ${number}`);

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
        هنراجع كل التفاصيل وهنتواصل معاك على{" "}
        <bdi
          dir="ltr"
          className="mx-0.5 inline-block rounded-md bg-slate-100 px-2 py-0.5 font-mono text-sm font-semibold text-text"
        >
          {request.contact.phone}
        </bdi>{" "}
        بالسعر التقديري ومدة التنفيذ.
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

        {/* Request Details List */}
        <dl className="divide-y divide-border/60 px-5 py-2 text-sm">
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-muted">نوع القطعة</dt>
            <dd className="font-semibold text-text">{request.productType}</dd>
          </div>

          {dimensions && (
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-muted">المقاسات المطلوبة</dt>
              <dd className="font-semibold text-text">{dimensions}</dd>
            </div>
          )}

          {request.woodType && (
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-muted">نوع الخشب</dt>
              <dd className="font-semibold text-text">{request.woodType}</dd>
            </div>
          )}

          {request.designImages.length > 0 && (
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-muted">صور التصميم المرفقة</dt>
              <dd className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-text ring-1 ring-border ring-inset">
                {request.designImages.length} {request.designImages.length === 1 ? "صورة" : "صور"}
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* Contextual Tracking Notice (Guest vs Logged-in) */}
      <div className="mt-5 rounded-xl border border-border/80 bg-surface px-4 py-3 text-xs leading-relaxed text-muted sm:text-sm">
        {isGuest ? (
          <p>
            احتفظ برقم الطلب، وتقدر تتابعه معانا مباشرة على واتساب. ولو سجّلت حساب هتقدر تتابع كل
            طلباتك من الموقع بسهولة.
          </p>
        ) : (
          <p className="flex flex-wrap items-center justify-center gap-1.5">
            <span>تقدر تتابع حالة الطلب في أي وقت من صفحة</span>
            <Link
              to={PATHS.myCustomRequests}
              className="inline-flex items-center gap-1 font-bold text-primary underline-offset-4 hover:underline"
            >
              <span>طلباتي المخصوصة</span>
              <ArrowLeft aria-hidden="true" size={14} />
            </Link>
          </p>
        )}
      </div>

      {/* Primary & Secondary Actions */}
      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <a
          href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-surface shadow-sm transition-all duration-200 hover:bg-primary-dark hover:shadow-md active:scale-[0.99]"
        >
          <MessageCircle aria-hidden="true" size={18} />
          <span>تابع على واتساب</span>
          <span className="sr-only"> (يفتح في نافذة جديدة)</span>
        </a>

        <Button
          variant="secondary"
          size="lg"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 rounded-xl"
        >
          <Plus aria-hidden="true" size={18} />
          <span>ابعت طلب تاني</span>
        </Button>
      </div>
    </div>
  );
}
