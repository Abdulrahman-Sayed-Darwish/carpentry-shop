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

      <div className="mx-auto max-w-300 px-4 py-8">
        <h1 className="mb-6 text-3xl text-primary">طلباتي</h1>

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
                <Skeleton key={index} className="h-24 rounded-card" />
              ))}
            </div>
          }
        >
          <ul
            aria-busy={orders.isPlaceholderData}
            className={`flex flex-col gap-4 ${orders.isPlaceholderData ? "opacity-60" : ""}`}
          >
            {orders.data?.data.map((order) => (
              <li key={order.id}>
                <OrderCard order={order} />
              </li>
            ))}
          </ul>

          {meta && (
            <Pagination
              page={meta.page}
              totalPages={meta.totalPages}
              onChange={(next) => {
                setSearchParams({ page: String(next) });
                window.scrollTo({ top: 0 });
              }}
            />
          )}

          <p className="mt-8 text-center text-sm text-muted">
            <Link to={PATHS.products} className="font-medium text-primary underline">
              كمّل التسوق
            </Link>
          </p>
        </QueryBoundary>
      </div>
    </>
  );
}
