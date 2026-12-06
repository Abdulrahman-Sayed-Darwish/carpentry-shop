import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import CustomRequestStatusBadge from "@/components/custom-request/CustomRequestStatusBadge";
import Skeleton from "@/components/ui/Skeleton";
import { siteConfig } from "@/config/siteConfig";
import { useCustomRequest } from "@/hooks/useCustomRequests";
import { PATHS } from "@/routes/paths";
import { isNotFoundError } from "@/utils/errors";
import { formatDate, formatOrderNumber } from "@/utils/formatOrder";
import { formatDimensions } from "@/utils/formatDimensions";
import { formatPrice } from "@/utils/formatPrice";
import { optimizeImage } from "@/utils/image";

export default function CustomRequestDetails() {
  const { id } = useParams();
  const { data: request, isLoading, isError, error, refetch } = useCustomRequest(id);

  if (isLoading) {
    return (
      <div role="status" className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <span className="sr-only">جاري التحميل...</span>
        <Skeleton className="h-5 w-36 rounded-lg" />
        <div className="mt-6 flex items-center gap-3">
          <Skeleton className="h-10 w-64 rounded-xl" />
          <Skeleton className="h-7 w-24 rounded-full" />
        </div>
        <Skeleton className="mt-3 h-4 w-44 rounded-md" />
        <Skeleton className="mt-8 h-32 w-full rounded-2xl" />
        <Skeleton className="mt-6 h-64 w-full rounded-2xl" />
      </div>
    );
  }

  if (isError && isNotFoundError(error)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-border bg-surface p-8 shadow-xs">
          <EmptyState
            title="الطلب غير موجود"
            action={
              <Link
                to={PATHS.myCustomRequests}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-90"
              >
                ارجع لطلباتي المخصوصة
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  if (isError || !request) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-border bg-surface p-8 shadow-xs">
          <ErrorState onRetry={() => refetch()} />
        </div>
      </div>
    );
  }

  const number = formatOrderNumber(request.id);
  const dimensions = formatDimensions(request.dimensions);

  return (
    <>
      <Helmet>
        <title>{`طلب مخصوص ${number} | ${siteConfig.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-[80vh] bg-gradient-to-b from-slate-50/60 via-transparent to-transparent">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
          {/* Breadcrumb Navigation */}
          <nav aria-label="مسار الصفحة" className="mb-6">
            <Link
              to={PATHS.myCustomRequests}
              className="group inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2 text-sm font-medium text-muted shadow-2xs transition-all duration-200 hover:border-primary/30 hover:text-primary"
            >
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
              <span>طلباتي المخصوصة</span>
            </Link>
          </nav>

          {/* Page Header */}
          <header className="mb-8 border-b border-border/80 pb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                  طلب مخصوص{" "}
                  <bdi
                    dir="ltr"
                    className="rounded-lg bg-primary/8 px-2.5 py-0.5 font-mono text-xl sm:text-2xl"
                  >
                    {number}
                  </bdi>
                </h1>
                <CustomRequestStatusBadge status={request.status} />
              </div>

              <div className="inline-flex items-center gap-2 rounded-lg bg-surface px-3 py-1.5 text-xs font-medium text-muted ring-1 ring-border ring-inset">
                <span>تاريخ الطلب:</span>
                <time className="font-semibold text-slate-700">
                  {formatDate(request.createdAt)}
                </time>
              </div>
            </div>
          </header>

          <div className="space-y-6">
            {/* Estimated Price Hero Card */}
            <section
              aria-labelledby="quote-heading"
              className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-l from-primary/[0.06] via-surface to-surface p-6 shadow-xs sm:p-7"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <span className="text-xs font-semibold tracking-wider text-primary/80 uppercase">
                    التسعير والتكلفة
                  </span>
                  <h2 id="quote-heading" className="text-lg font-bold text-slate-900 sm:text-xl">
                    السعر التقديري
                  </h2>
                </div>

                {request.estimatedPrice !== null ? (
                  <div className="rounded-xl border border-primary/15 bg-white/90 px-5 py-3 shadow-2xs backdrop-blur-xs">
                    <p className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
                      {formatPrice(request.estimatedPrice)}
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 text-sm font-medium text-amber-900">
                    <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-amber-500" />
                    <p>الطلب لسه تحت المراجعة، هنتواصل معاك بالسعر قريب.</p>
                  </div>
                )}
              </div>
            </section>

            {/* Request Specifications & Contact Grid */}
            <section
              aria-labelledby="details-heading"
              className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-7"
            >
              <div className="mb-6 flex items-center justify-between border-b border-border/70 pb-4">
                <h2 id="details-heading" className="text-lg font-bold text-slate-900 sm:text-xl">
                  تفاصيل الطلب والمواصفات
                </h2>
              </div>

              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border/60 bg-slate-50/50 p-4">
                  <dt className="text-xs font-medium text-muted">نوع القطعة</dt>
                  <dd className="mt-1 text-base font-semibold text-slate-900">
                    {request.productType}
                  </dd>
                </div>

                {dimensions && (
                  <div className="rounded-xl border border-border/60 bg-slate-50/50 p-4">
                    <dt className="text-xs font-medium text-muted">المقاسات المطلوبة</dt>
                    <dd className="mt-1 text-base font-semibold text-slate-900">{dimensions}</dd>
                  </div>
                )}

                {request.woodType && (
                  <div className="rounded-xl border border-border/60 bg-slate-50/50 p-4">
                    <dt className="text-xs font-medium text-muted">نوع الخشب</dt>
                    <dd className="mt-1 text-base font-semibold text-slate-900">
                      {request.woodType}
                    </dd>
                  </div>
                )}

                <div className="rounded-xl border border-border/60 bg-slate-50/50 p-4">
                  <dt className="text-xs font-medium text-muted">بيانات التواصل</dt>
                  <dd className="mt-1 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-slate-900">
                    <span>{request.contact.name}</span>
                    <bdi
                      dir="ltr"
                      className="rounded-md bg-white px-2 py-0.5 font-mono text-xs text-slate-700 ring-1 ring-border ring-inset"
                    >
                      {request.contact.phone}
                    </bdi>
                  </dd>
                </div>

                {request.description && (
                  <div className="rounded-xl border border-border/60 bg-slate-50/50 p-4 sm:col-span-2">
                    <dt className="text-xs font-medium text-muted">الوصف والملاحظات الإضافية</dt>
                    <dd className="mt-2 text-sm leading-relaxed whitespace-pre-line text-slate-700">
                      {request.description}
                    </dd>
                  </div>
                )}
              </dl>
            </section>

            {/* Design Images Gallery */}
            {request.designImages.length > 0 && (
              <section
                aria-labelledby="images-heading"
                className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <h2 id="images-heading" className="text-lg font-bold text-slate-900 sm:text-xl">
                    صور التصميم المرفقة
                  </h2>
                  <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-medium text-slate-600">
                    {request.designImages.length}{" "}
                    {request.designImages.length === 1 ? "صورة" : "صور"}
                  </span>
                </div>

                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {request.designImages.map((image, index) => (
                    <li
                      key={image}
                      className="group relative aspect-square overflow-hidden rounded-2xl border border-border bg-slate-100 shadow-2xs"
                    >
                      <img
                        src={optimizeImage(image, 400)}
                        alt={`صورة التصميم ${index + 1}`}
                        width={400}
                        height={400}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <span className="text-xs font-medium text-white">تصميم #{index + 1}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Support / WhatsApp Note */}
            <aside className="flex items-start gap-3 rounded-2xl border border-border/80 bg-surface/80 px-5 py-4 text-sm text-muted shadow-2xs">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary"
              >
                !
              </span>
              <p className="leading-relaxed">
                لو عايز تعدّل في مواصفات الطلب أو تلغيه، تواصل معانا مباشرة على واتساب وهنساعدك فوراً.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
