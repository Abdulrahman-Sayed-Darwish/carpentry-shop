import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Package, RotateCcw, Sparkles } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { CardGrid, CardGridSkeleton } from "@/components/common/CardGrid";
import ProductCard from "@/components/common/ProductCard";
import ProductFilters from "@/components/common/ProductFilters";
import QueryBoundary from "@/components/common/QueryBoundary";
import Pagination from "@/components/ui/Pagination";
import { siteConfig } from "@/config/siteConfig";
import { useCategories } from "@/hooks/useCategories";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";
import { useProducts } from "@/hooks/useProducts";
import { PATHS } from "@/routes/paths";
import type { ProductFilters as Filters } from "@/types/product.types";
import { parseOptionalNumber, parsePositiveInt } from "@/utils/params";

const PAGE_SIZE = 12;

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = parsePositiveInt(searchParams.get("page"), 1);
  const category = searchParams.get("category") ?? "";
  const search = searchParams.get("search") ?? "";
  const minPrice = parseOptionalNumber(searchParams.get("minPrice"));
  const maxPrice = parseOptionalNumber(searchParams.get("maxPrice"));

  // Typing is local and instant; the URL (and the request) update after a pause
  const [searchText, setSearchText] = useState(search);

  // Any change except the page number sends the user back to page 1
  function updateParams(changes: Record<string, string | undefined>) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      for (const [key, value] of Object.entries(changes)) {
        if (value) next.set(key, value);
        else next.delete(key);
      }
      if (!("page" in changes)) next.delete("page");
      return next;
    });
  }

  const debouncedSearch = useDebouncedCallback((value: string) => {
    updateParams({ search: value.trim() || undefined });
  });

  function clearFilters() {
    debouncedSearch.cancel();
    setSearchText("");
    setSearchParams({});
  }

  const filters: Filters = {
    page,
    limit: PAGE_SIZE,
    category: category || undefined,
    search: search || undefined,
    minPrice,
    maxPrice,
  };

  // get Data
  const categories = useCategories();
  const products = useProducts(filters);
  const meta = products.data?.meta;
  const hasActiveFilters = Boolean(
    category || search || minPrice !== undefined || maxPrice !== undefined,
  );

  return (
    <>
      <Helmet>
        <title>{`المنتجات | ${siteConfig.name}`}</title>
        <meta name="description" content="تصفّح منتجاتنا الخشبية الجاهزة للطلب" />
      </Helmet>

      <div className="min-h-[82vh] bg-gradient-to-b from-primary/[0.03] via-slate-50/40 to-transparent">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
          {/* Page Header Banner */}
          <header className="mb-8 flex flex-col justify-between gap-4 border-b border-border/80 pb-6 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl lg:text-4xl">
                  المنتجات
                </h1>
                {meta && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary ring-1 ring-primary/20 ring-inset">
                    <Package aria-hidden="true" size={13} />
                    <span>{meta.total} منتج</span>
                  </span>
                )}
              </div>
              <p className="text-sm text-muted">
                تشكيلة مختارة من القطع الخشبية المصنوعة بعناية لتناسب ذوقك ومساحتك
              </p>
            </div>

            <Link
              to={PATHS.customRequest}
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-primary/25 bg-surface px-4 py-2.5 text-xs font-bold text-primary shadow-2xs transition-all duration-200 hover:border-primary hover:bg-primary hover:text-surface sm:text-sm"
            >
              <Sparkles aria-hidden="true" size={16} />
              <span>اطلب قطعة بمقاس خاص</span>
            </Link>
          </header>

          {/* Catalog Grid Layout */}
          <div className="grid items-start gap-7 lg:grid-cols-[300px_1fr] xl:gap-8">
            {/* Sticky Filters Sidebar */}
            <aside className="lg:sticky lg:top-24">
              <ProductFilters
                categories={categories.data ?? []}
                search={searchText}
                category={category}
                minPrice={minPrice}
                maxPrice={maxPrice}
                hasActiveFilters={hasActiveFilters}
                onSearchChange={(value) => {
                  setSearchText(value);
                  debouncedSearch.call(value);
                }}
                onCategoryChange={(value) => updateParams({ category: value || undefined })}
                onPriceApply={(min, max) =>
                  updateParams({ minPrice: min || undefined, maxPrice: max || undefined })
                }
                onClear={clearFilters}
              />
            </aside>

            {/* Products Results Area */}
            <section aria-label="نتائج المنتجات" className="min-w-0">
              {/* Top Results Status Bar */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface/90 px-4 py-3 shadow-2xs">
                <p aria-live="polite" className="text-xs font-medium text-muted sm:text-sm">
                  {meta ? (
                    <>
                      عرض{" "}
                      <span className="font-bold text-text">{products.data?.data.length ?? 0}</span>{" "}
                      من أصل <span className="font-bold text-primary">{meta.total}</span> منتج
                    </>
                  ) : (
                    "جاري تحميل المنتجات..."
                  )}
                </p>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-text transition-colors hover:bg-danger/10 hover:text-danger"
                  >
                    <RotateCcw aria-hidden="true" size={13} />
                    <span>إعادة ضبط الفلاتر</span>
                  </button>
                )}
              </div>

              <QueryBoundary
                isLoading={products.isLoading}
                isError={products.isError}
                isEmpty={products.data?.data.length === 0}
                onRetry={() => products.refetch()}
                emptyTitle="مفيش منتجات مطابقة"
                emptyDescription={hasActiveFilters ? "جرّب تغيّر الفلاتر أو امسحها" : undefined}
                skeleton={<CardGridSkeleton count={PAGE_SIZE} />}
              >
                <div
                  aria-busy={products.isPlaceholderData}
                  className={`transition-opacity duration-300 ${
                    products.isPlaceholderData ? "pointer-events-none opacity-55" : "opacity-100"
                  }`}
                >
                  <CardGrid>
                    {products.data?.data.map((product) => (
                      <li key={product.id}>
                        <ProductCard product={product} />
                      </li>
                    ))}
                  </CardGrid>
                </div>

                {meta && meta.totalPages > 1 && (
                  <div className="mt-10 flex justify-center">
                    <div className="rounded-2xl border border-border/80 bg-surface px-4 py-2.5 shadow-2xs">
                      <Pagination
                        page={meta.page}
                        totalPages={meta.totalPages}
                        onChange={(next) => {
                          updateParams({ page: String(next) });
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      />
                    </div>
                  </div>
                )}
              </QueryBoundary>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
