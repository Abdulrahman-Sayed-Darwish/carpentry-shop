import { Helmet } from "react-helmet-async";
import { ArrowLeft, Plus, Sparkles } from "lucide-react";
import { Link } from "react-router";
import QueryBoundary from "@/components/common/QueryBoundary";
import CustomRequestCard from "@/components/custom-request/CustomRequestCard";
import Skeleton from "@/components/ui/Skeleton";
import { siteConfig } from "@/config/siteConfig";
import { useMyCustomRequests } from "@/hooks/useCustomRequests";
import { PATHS } from "@/routes/paths";

export default function MyCustomRequests() {
  const requests = useMyCustomRequests();
  const totalRequests = requests.data?.length ?? 0;

  return (
    <>
      <Helmet>
        <title>{`طلباتي المخصوصة | ${siteConfig.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-[78vh] bg-gradient-to-b from-primary/[0.03] via-slate-50/50 to-transparent">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
          {/* Header Section */}
          <header className="mb-8 flex flex-col gap-4 border-b border-border/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
                  طلباتي المخصوصة
                </h1>
                {!requests.isLoading && totalRequests > 0 && (
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary ring-1 ring-primary/20 ring-inset">
                    {totalRequests} {totalRequests === 1 ? "طلب" : "طلبات"}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted">
                تابع حالة طلبات التصنيع الخاصة بيك والتسعيرات التقديرية لكل قطعة
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to={PATHS.orders}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-sm font-medium text-muted shadow-2xs transition-all duration-200 hover:border-primary/30 hover:text-primary"
              >
                <span>طلباتي العادية</span>
                <ArrowLeft aria-hidden="true" size={15} />
              </Link>

              <Link
                to={PATHS.customRequest}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-surface shadow-xs transition-all duration-200 hover:bg-primary-dark hover:shadow-sm active:scale-[0.99]"
              >
                <Plus aria-hidden="true" size={16} />
                <span>طلب تصنيع جديد</span>
              </Link>
            </div>
          </header>

          {/* Main Content */}
          <QueryBoundary
            isLoading={requests.isLoading}
            isError={requests.isError}
            isEmpty={requests.data?.length === 0}
            onRetry={() => requests.refetch()}
            emptyTitle="مفيش طلبات تصنيع لسه"
            emptyDescription="ابعتلنا فكرتك وهنتواصل معاك بسعر تقديري"
            skeleton={
              <div className="flex flex-col gap-4">
                {Array.from({ length: 3 }, (_, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-border/80 bg-surface p-5 shadow-2xs"
                  >
                    <Skeleton className="h-24 rounded-xl" />
                  </div>
                ))}
              </div>
            }
          >
            <ul className="flex flex-col gap-4">
              {requests.data?.map((request) => (
                <li
                  key={request.id}
                  className="transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <CustomRequestCard request={request} />
                </li>
              ))}
            </ul>
          </QueryBoundary>

          {/* Bottom CTA Card */}
          <footer className="mt-12 rounded-2xl border border-border/80 bg-surface/90 p-6 text-center shadow-2xs sm:p-7">
            <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Sparkles aria-hidden="true" size={18} />
            </div>
            <h2 className="text-base font-bold text-text">عندك فكرة قطعة جديدة في بالك؟</h2>
            <p className="mx-auto mt-1 mb-5 max-w-md text-xs leading-relaxed text-muted sm:text-sm">
              شاركنا المقاسات والتصميم اللي يناسب بيتك وهنبعتلك السعر التقديري في أسرع وقت.
            </p>
            <Link
              to={PATHS.customRequest}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-surface shadow-sm transition-all duration-200 hover:bg-primary-dark hover:shadow-md active:scale-[0.99]"
            >
              <Plus aria-hidden="true" size={17} />
              <span>ابعت طلب تصنيع جديد</span>
            </Link>
          </footer>
        </div>
      </div>
    </>
  );
}
