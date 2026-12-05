import { useEffect, useRef } from "react";
import { CircleCheck } from "lucide-react";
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
    <div className="text-center">
      <CircleCheck aria-hidden="true" size={56} className="mx-auto text-success" />

      <h1 ref={headingRef} tabIndex={-1} className="mt-4 text-3xl text-primary focus:outline-none">
        تم استلام طلبك
      </h1>

      <p className="mt-2 text-muted">
        هنراجع التفاصيل ونتواصل معاك على{" "}
        <bdi dir="ltr" className="font-medium text-text">
          {request.contact.phone}
        </bdi>{" "}
        بسعر تقديري.
      </p>

      <dl className="mt-6 flex flex-col gap-2 rounded-card border border-border bg-surface p-4 text-start">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">رقم الطلب</dt>
          <dd>
            <bdi dir="ltr" className="font-bold">
              {number}
            </bdi>
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">نوع القطعة</dt>
          <dd>{request.productType}</dd>
        </div>
        {dimensions && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">المقاسات</dt>
            <dd>{dimensions}</dd>
          </div>
        )}
        {request.woodType && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">نوع الخشب</dt>
            <dd>{request.woodType}</dd>
          </div>
        )}
        {request.designImages.length > 0 && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">صور التصميم</dt>
            <dd>{request.designImages.length}</dd>
          </div>
        )}
      </dl>

      {isGuest ? (
        <p className="mt-4 text-sm text-muted">
          احتفظ برقم الطلب، وتقدر تتابعه معانا على واتساب. ولو سجّلت حساب هتتابع طلباتك من الموقع.
        </p>
      ) : (
        <p className="mt-4 text-sm text-muted">
          تقدر تتابع حالة الطلب في أي وقت من{" "}
          <Link to={PATHS.myCustomRequests} className="font-medium text-primary underline">
            طلباتي المخصوصة
          </Link>
          .
        </p>
      )}

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <a
          href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-field bg-primary px-6 font-bold text-surface hover:bg-primary-dark"
        >
          تابع على واتساب
          <span className="sr-only"> (يفتح في نافذة جديدة)</span>
        </a>
        <Button variant="secondary" size="lg" onClick={onReset}>
          ابعت طلب تاني
        </Button>
      </div>
    </div>
  );
}
