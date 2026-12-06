import { Helmet } from "react-helmet-async";
import { ChevronLeft, MessageCircle, Ruler, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Link, useParams } from "react-router";
import AddToCart from "@/components/common/AddToCart";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import ProductGallery from "@/components/common/ProductGallery";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";
import { siteConfig } from "@/config/siteConfig";
import { useProduct } from "@/hooks/useProducts";
import { PATHS } from "@/routes/paths";
import { isNotFoundError } from "@/utils/errors";
import { formatDimensions } from "@/utils/formatDimensions";
import { formatPrice } from "@/utils/formatPrice";

const LOW_STOCK_THRESHOLD = 5;

function StockStatus({ stock }: { stock: number }) {
  if (stock <= 0) return <Badge tone="danger">نفد من المخزون</Badge>;
  if (stock < LOW_STOCK_THRESHOLD) return <Badge tone="warning">متبقي {stock} قطع فقط</Badge>;
  return <Badge tone="success">متوفر وجاهز للطلب</Badge>;
}

export default function ProductDetails() {
  const { id } = useParams();
  const { data: product, isLoading, isError, error, refetch } = useProduct(id);

  if (isLoading) {
    return (
      <div role="status" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <span className="sr-only">جاري التحميل...</span>
        <Skeleton className="mb-8 h-5 w-64 rounded-lg" />
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Skeleton className="aspect-4/3 w-full rounded-3xl" />
          </div>
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Skeleton className="h-6 w-28 rounded-full" />
            <Skeleton className="h-10 w-4/5 rounded-xl" />
            <Skeleton className="h-12 w-1/2 rounded-xl" />
            <Skeleton className="h-28 w-full rounded-2xl" />
            <Skeleton className="h-14 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (isError && isNotFoundError(error)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <Helmet>
          <title>{`المنتج غير موجود | ${siteConfig.name}`}</title>
        </Helmet>
        <div className="rounded-3xl border border-border bg-surface p-8 shadow-xs">
          <EmptyState
            title="المنتج غير موجود"
            description="ممكن يكون الرابط غلط أو المنتج اتشال"
            action={
              <Link
                to={PATHS.products}
                className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-surface shadow-xs transition-opacity hover:opacity-90"
              >
                تصفّح كل المنتجات
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-border bg-surface p-8 shadow-xs">
          <ErrorState onRetry={() => refetch()} />
        </div>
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

      <div className="min-h-[82vh] bg-gradient-to-b from-slate-50/60 via-transparent to-transparent">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
          {/* Breadcrumb Navigation */}
          <nav aria-label="مسار الصفحة" className="mb-7">
            <ol className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-border/80 bg-surface/90 px-3.5 py-2 text-xs font-medium text-muted shadow-2xs sm:text-sm">
              <li>
                <Link to={PATHS.home} className="transition-colors hover:text-primary">
                  الرئيسية
                </Link>
              </li>
              <li aria-hidden="true" className="text-border">
                <ChevronLeft size={15} />
              </li>
              <li>
                <Link to={PATHS.products} className="transition-colors hover:text-primary">
                  المنتجات
                </Link>
              </li>
              <li aria-hidden="true" className="text-border">
                <ChevronLeft size={15} />
              </li>
              <li aria-current="page" className="line-clamp-1 font-semibold text-text">
                {product.name}
              </li>
            </ol>
          </nav>

          {/* Main Product Layout */}
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Gallery Column (7 cols on large screens, sticky) */}
            <div className="lg:sticky lg:top-24 lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-border bg-surface p-3 shadow-xs sm:p-4">
                {/* key resets the selected image when navigating to another product */}
                <ProductGallery key={product.id} images={product.images} name={product.name} />
              </div>
            </div>

            {/* Product Details Column (5 cols on large screens) */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {/* Category & Stock Row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary ring-1 ring-primary/20 ring-inset">
                  {product.category.name}
                </span>
                <StockStatus stock={product.stock} />
              </div>

              {/* Title & Price Card */}
              <div className="space-y-4">
                <h1 className="text-2xl leading-snug font-extrabold tracking-tight text-text sm:text-3xl lg:text-[2rem]">
                  {product.name}
                </h1>

                <div className="flex items-baseline justify-between rounded-2xl border border-primary/15 bg-gradient-to-l from-primary/[0.06] via-surface to-surface px-5 py-4 shadow-2xs">
                  <span className="text-xs font-semibold text-muted">السعر</span>
                  <p className="text-2xl font-black tracking-tight text-primary sm:text-3xl">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </div>

              {/* Description */}
              {product.description && (
                <div className="rounded-2xl border border-border/80 bg-surface p-5 shadow-2xs">
                  <h2 className="mb-2 text-xs font-bold tracking-wider text-muted uppercase">
                    وصف المنتج والتفاصيل
                  </h2>
                  <p className="text-sm leading-relaxed whitespace-pre-line text-text/90">
                    {product.description}
                  </p>
                </div>
              )}

              {/* Dimensions Spec Box */}
              {dimensions && (
                <dl className="flex items-center justify-between rounded-2xl border border-border/80 bg-slate-50/70 px-5 py-3.5">
                  <dt className="flex items-center gap-2 text-sm font-semibold text-muted">
                    <Ruler aria-hidden="true" size={17} className="text-primary" />
                    <span>المقاسات</span>
                  </dt>
                  <dd className="text-sm font-bold text-text">{dimensions}</dd>
                </dl>
              )}

              {/* Purchase Actions Card */}
              <div className="space-y-3 rounded-3xl border border-border bg-surface p-5 shadow-xs sm:p-6">
                {/* key resets the quantity when navigating to another product */}
                <AddToCart key={product.id} product={product} />

                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/[0.04] px-6 text-sm font-bold text-primary transition-all duration-200 hover:border-primary hover:bg-primary hover:text-surface active:scale-[0.99]"
                >
                  <MessageCircle aria-hidden="true" size={18} />
                  <span>اسأل عن المنتج على واتساب</span>
                  <span className="sr-only"> (يفتح في نافذة جديدة)</span>
                </a>
              </div>

              {/* Trust & Craftsmanship Highlights */}
              <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
                <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-border/70 bg-surface/80 p-3">
                  <ShieldCheck aria-hidden="true" size={18} className="text-primary" />
                  <span className="text-[11px] font-semibold text-muted">جودة خامات مضمونة</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-border/70 bg-surface/80 p-3">
                  <Truck aria-hidden="true" size={18} className="text-primary" />
                  <span className="text-[11px] font-semibold text-muted">شحن آمن لباب البيت</span>
                </div>
                <Link
                  to={PATHS.customRequest}
                  className="flex flex-col items-center gap-1.5 rounded-2xl border border-border/70 bg-surface/80 p-3 transition-colors hover:border-primary/40 hover:bg-primary/[0.03]"
                >
                  <Sparkles aria-hidden="true" size={18} className="text-primary" />
                  <span className="text-[11px] font-semibold text-primary">اطلبها بمقاس خاص</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
