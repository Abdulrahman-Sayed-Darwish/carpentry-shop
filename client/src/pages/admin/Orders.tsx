import { Helmet } from "react-helmet-async";
import { Package } from "lucide-react";
import { useSearchParams } from "react-router";
import OrderFilters from "@/components/admin/OrderFilters";
import OrdersTable from "@/components/admin/OrdersTable";
import QueryBoundary from "@/components/common/QueryBoundary";
import Pagination from "@/components/ui/Pagination";
import Skeleton from "@/components/ui/Skeleton";
import { siteConfig } from "@/config/siteConfig";
import { useAdminOrders } from "@/hooks/useOrders";
import {
  buildOrderFilters,
  parseOrderStatusParam,
  parsePaymentStatusParam,
  updateOrderSearchParams,
} from "@/utils/orderParams";
import type { OrderParamChanges } from "@/utils/orderParams";
import { parsePositiveInt } from "@/utils/params";

export default function AdminOrdersPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // The URL is the single source of truth for the filters
  const status = parseOrderStatusParam(searchParams.get("status"));
  const paymentStatus = parsePaymentStatusParam(searchParams.get("paymentStatus"));
  const page = parsePositiveInt(searchParams.get("page"), 1);
  const filters = buildOrderFilters(status, paymentStatus, page);

  const orders = useAdminOrders(filters);
  const meta = orders.data?.meta;

  const change = (changes: OrderParamChanges) =>
    setSearchParams((previous) => updateOrderSearchParams(previous, changes));

  // Pending with no payment filter is the default view: an empty list there is good news
  const isDefaultView = status === "pending" && paymentStatus === undefined;

  return (
    <>
      <Helmet>
        <title>{`الطلبات | لوحة التحكم | ${siteConfig.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="space-y-6">
        {/* Page Header */}
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border/80 pb-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
                الطلبات
              </h1>
              {meta && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-0.5 text-xs font-bold text-primary tabular-nums ring-1 ring-primary/20 ring-inset">
                  <Package aria-hidden="true" size={13} />
                  <span>{meta.total} طلب</span>
                </span>
              )}
            </div>
            <p className="text-sm text-muted">
              متابعة ومراجعة طلبات العملاء وتحديث حالة التنفيذ والتحصيل
            </p>
          </div>
        </header>

        {/* Filters Card */}
        <OrderFilters
          status={status}
          paymentStatus={paymentStatus}
          onStatusChange={(value) => change({ status: value })}
          onPaymentStatusChange={(value) => change({ paymentStatus: value })}
        />

        {/* Results Count Bar */}
        <div className="flex items-center justify-between rounded-2xl border border-border/80 bg-surface/90 px-4 py-2.5 shadow-2xs">
          <p aria-live="polite" className="text-xs font-medium text-muted sm:text-sm">
            {meta ? (
              <>
                عرض <span className="font-bold text-text">{orders.data?.data.length ?? 0}</span> من
                أصل <span className="font-bold text-primary tabular-nums">{meta.total}</span> طلب
              </>
            ) : (
              "جاري تحميل الطلبات..."
            )}
          </p>
        </div>

        {/* Orders List / Table */}
        <QueryBoundary
          isLoading={orders.isLoading}
          isError={orders.isError}
          isEmpty={orders.data?.data.length === 0}
          onRetry={() => orders.refetch()}
          emptyTitle={isDefaultView ? "مفيش طلبات قيد المراجعة" : "مفيش طلبات مطابقة للفلاتر"}
          emptyDescription={
            isDefaultView ? "كل الطلبات الجديدة اتراجعت" : "جرّب تغيّر الفلاتر أو اختار الكل"
          }
          skeleton={
            <div className="space-y-3 rounded-3xl border border-border bg-surface p-5 shadow-2xs">
              {Array.from({ length: 5 }, (_, index) => (
                <Skeleton key={index} className="h-14 rounded-2xl" />
              ))}
            </div>
          }
        >
          <div
            aria-busy={orders.isPlaceholderData}
            className={`transition-opacity duration-300 ${
              orders.isPlaceholderData ? "pointer-events-none opacity-55" : "opacity-100"
            }`}
          >
            <OrdersTable orders={orders.data?.data ?? []} />
          </div>

          {meta && meta.totalPages > 1 && (
            <div className="mt-8 flex justify-center">
              <div className="rounded-2xl border border-border/80 bg-surface px-4 py-2.5 shadow-2xs">
                <Pagination
                  page={meta.page}
                  totalPages={meta.totalPages}
                  onChange={(next) => {
                    change({ page: next });
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                />
              </div>
            </div>
          )}
        </QueryBoundary>
      </div>
    </>
  );
}
