import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router";
import QueryBoundary from "@/components/common/QueryBoundary";
import OrderCard from "@/components/orders/OrderCard";
import Pagination from "@/components/ui/Pagination";
import Skeleton from "@/components/ui/Skeleton";
import { siteConfig } from "@/config/siteConfig";
import { useMyOrders } from "@/hooks/useOrders";
import { PATHS } from "@/routes/paths";
import { parsePositiveInt } from "@/utils/params";

const PAGE_SIZE = 10;

export default function Orders() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parsePositiveInt(searchParams.get("page"), 1);

  const orders = useMyOrders({ page, limit: PAGE_SIZE });
  const meta = orders.data?.meta;

  return (
    <>
      <Helmet>
        <title>{`طلباتي | ${siteConfig.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-[75vh] bg-linear-to-b from-slate-50/70 via-white to-white">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
          {/* Header Section */}
          <header className="mb-8 flex flex-col gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                  طلباتي
                </h1>
                {meta?.total !== undefined && meta.total > 0 && (
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary ring-1 ring-primary/20 ring-inset">
                    {meta.total} {meta.total === 1 ? "طلب" : "طلبات"}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-500">
                تابع حالة طلباتك الحالية وسجل مشترياتك السابقة بكل سهولة
              </p>
            </div>

            <Link
              to={PATHS.myCustomRequests}
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-xs transition-all duration-200 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
            >
              <span>طلباتي المخصوصة</span>
              <span aria-hidden="true" className="text-base leading-none">
                ←
              </span>
            </Link>
          </header>

          {/* Main Content */}
          <QueryBoundary
            isLoading={orders.isLoading}
            isError={orders.isError}
            isEmpty={orders.data?.data.length === 0}
            onRetry={() => orders.refetch()}
            emptyTitle="مفيش طلبات لسه"
            emptyDescription="أول ما تعمل طلب هتلاقيه هنا"
            skeleton={
              <div className="flex flex-col gap-4">
                {Array.from({ length: 3 }, (_, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-xs"
                  >
                    <Skeleton className="h-24 rounded-xl" />
                  </div>
                ))}
              </div>
            }
          >
            <ul
              aria-busy={orders.isPlaceholderData}
              className={`flex flex-col gap-4 transition-opacity duration-300 ${
                orders.isPlaceholderData ? "pointer-events-none opacity-50" : "opacity-100"
              }`}
            >
              {orders.data?.data.map((order) => (
                <li
                  key={order.id}
                  className="transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <OrderCard order={order} />
                </li>
              ))}
            </ul>

            {/* Pagination Wrapper */}
            {meta && meta.totalPages > 1 && (
              <div className="mt-10 flex justify-center">
                <div className="rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 shadow-xs">
                  <Pagination
                    page={meta.page}
                    totalPages={meta.totalPages}
                    onChange={(next) => {
                      setSearchParams({ page: String(next) });
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  />
                </div>
              </div>
            )}

            {/* Bottom Actions Footer */}
            <footer className="mt-12 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-6 text-center backdrop-blur-xs">
              <p className="mb-4 text-sm text-slate-600">
                بتدور على حاجة تانية أو حابب تطلب تصميم خاص؟
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  to={PATHS.products}
                  className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:opacity-95 hover:shadow-md active:scale-[0.99]"
                >
                  كمّل التسوق
                </Link>
                <Link
                  to={PATHS.myCustomRequests}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-2xs transition-all duration-200 hover:border-primary/40 hover:text-primary"
                >
                  طلباتي المخصوصة
                </Link>
              </div>
            </footer>
          </QueryBoundary>
        </div>
      </div>
    </>
  );
}
