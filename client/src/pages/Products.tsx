import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router";
import { CardGrid, CardGridSkeleton } from "@/components/common/CardGrid";
import ProductCard from "@/components/common/ProductCard";
import ProductFilters from "@/components/common/ProductFilters";
import QueryBoundary from "@/components/common/QueryBoundary";
import Pagination from "@/components/ui/Pagination";
import { siteConfig } from "@/config/siteConfig";
import { useCategories } from "@/hooks/useCategories";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";
import { useProducts } from "@/hooks/useProducts";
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

      <div className="mx-auto max-w-300 px-4 py-8">
        <h1 className="mb-6 text-3xl text-primary">المنتجات</h1>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside>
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

          <section aria-label="نتائج المنتجات">
            <p aria-live="polite" className="mb-4 text-sm text-muted">
              {meta ? `${meta.total} منتج` : ""}
            </p>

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
                className={products.isPlaceholderData ? "opacity-60 transition-opacity" : ""}
              >
                <CardGrid>
                  {products.data?.data.map((product) => (
                    <li key={product.id}>
                      <ProductCard product={product} />
                    </li>
                  ))}
                </CardGrid>
              </div>

              {meta && (
                <Pagination
                  page={meta.page}
                  totalPages={meta.totalPages}
                  onChange={(next) => {
                    updateParams({ page: String(next) });
                    window.scrollTo({ top: 0 });
                  }}
                />
              )}
            </QueryBoundary>
          </section>
        </div>
      </div>
    </>
  );
}
