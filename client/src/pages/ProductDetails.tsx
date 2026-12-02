import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import ProductGallery from "@/components/common/ProductGallery";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";
import { siteConfig } from "@/config/siteConfig";
import { useProduct } from "@/hooks/useProducts";
import { PATHS } from "@/routes/paths";
import { formatDimensions } from "@/utils/formatDimensions";
import { formatPrice } from "@/utils/formatPrice";
import { isNotFoundError } from "@/utils/errors";
import AddToCart from "@/components/common/AddToCart";
const LOW_STOCK_THRESHOLD = 5;

function StockStatus({ stock }: { stock: number }) {
  if (stock <= 0) return <Badge tone="danger">نفد من المخزون</Badge>;
  if (stock < LOW_STOCK_THRESHOLD) return <Badge tone="warning">متبقي {stock} قطع</Badge>;
  return <Badge tone="success">متوفر</Badge>;
}

export default function ProductDetails() {
  const { id } = useParams();
  const { data: product, isLoading, isError, error, refetch } = useProduct(id);

  if (isLoading) {
    return (
      <div role="status" className="mx-auto max-w-300 px-4 py-8">
        <span className="sr-only">جاري التحميل...</span>
        <div className="grid gap-8 md:grid-cols-2">
          <Skeleton className="aspect-4/3 rounded-card" />
          <div className="flex flex-col gap-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (isError && isNotFoundError(error)) {
    return (
      <div className="mx-auto max-w-300 px-4 py-8">
        <Helmet>
          <title>{`المنتج غير موجود | ${siteConfig.name}`}</title>
        </Helmet>
        <EmptyState
          title="المنتج غير موجود"
          description="ممكن يكون الرابط غلط أو المنتج اتشال"
          action={
            <Link to={PATHS.products} className="font-medium text-primary underline">
              تصفّح كل المنتجات
            </Link>
          }
        />
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="mx-auto max-w-300 px-4 py-8">
        <ErrorState onRetry={() => refetch()} />
      </div>
    );
  }

  const dimensions = formatDimensions(product.dimensions);
  const whatsappText = encodeURIComponent(`مرحبًا، عايز أسأل عن المنتج: ${product.name}`);

  return (
    <>
      <Helmet>
        <title>{`${product.name} | ${siteConfig.name}`}</title>
        <meta
          name="description"
          content={product.description || `${product.name} من ${siteConfig.name}`}
        />
      </Helmet>

      <div className="mx-auto max-w-300 px-4 py-8">
        <nav aria-label="مسار الصفحة" className="mb-6 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to={PATHS.home} className="hover:text-primary">
                الرئيسية
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to={PATHS.products} className="hover:text-primary">
                المنتجات
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-text">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid gap-8 md:grid-cols-2">
          {/* key resets the selected image when navigating to another product */}
          <ProductGallery key={product.id} images={product.images} name={product.name} />

          <div className="flex flex-col gap-4">
            <p className="text-sm text-muted">{product.category.name}</p>
            <h1 className="text-3xl text-primary">{product.name}</h1>
            <p className="text-2xl font-bold">{formatPrice(product.price)}</p>
            <StockStatus stock={product.stock} />

            {product.description && <p className="whitespace-pre-line">{product.description}</p>}

            {dimensions && (
              <dl className="flex gap-2">
                <dt className="font-medium">المقاسات:</dt>
                <dd>{dimensions}</dd>
              </dl>
            )}
            {/* key resets the quantity when navigating to another product */}
            <AddToCart key={product.id} product={product} />
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-12 items-center justify-center rounded-field border border-primary px-6 font-bold text-primary hover:bg-background"
            >
              اسأل عن المنتج على واتساب
              <span className="sr-only"> (يفتح في نافذة جديدة)</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
