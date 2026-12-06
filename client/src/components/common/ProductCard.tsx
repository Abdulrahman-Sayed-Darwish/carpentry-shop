import { ArrowUpLeft, ImageOff } from "lucide-react";
import { Link } from "react-router";
import Badge from "@/components/ui/Badge";
import { PATHS } from "@/routes/paths";
import type { Product } from "@/types/product.types";
import { formatPrice } from "@/utils/formatPrice";
import { optimizeImage } from "@/utils/image";

const LOW_STOCK_THRESHOLD = 5;

function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) return <Badge tone="danger">نفد من المخزون</Badge>;
  if (stock < LOW_STOCK_THRESHOLD) return <Badge tone="warning">متبقي {stock} قطع</Badge>;
  return null;
}

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];
  const isOutOfStock = product.stock <= 0;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-2xs transition-all duration-300 focus-within:-translate-y-1 focus-within:border-primary/35 focus-within:shadow-md hover:-translate-y-1 hover:border-primary/35 hover:shadow-md">
      {/* Product Image Container */}
      <div className="relative aspect-4/3 overflow-hidden bg-slate-100/80">
        {image ? (
          <img
            src={optimizeImage(image)}
            alt={product.name}
            width={600}
            height={450}
            loading="lazy"
            className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
              isOutOfStock ? "opacity-75 grayscale-[25%]" : ""
            }`}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-muted">
            <ImageOff aria-hidden="true" size={24} className="opacity-45" />
            <span className="text-xs font-medium">لا توجد صورة</span>
          </div>
        )}

        {/* Top Badges Overlay (Category & Stock) */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap items-start justify-between gap-2">
          <span className="rounded-full border border-border/60 bg-surface/90 px-3 py-1 text-[11px] font-bold text-text shadow-2xs backdrop-blur-xs">
            {product.category.name}
          </span>

          <div className="shadow-2xs">
            <StockBadge stock={product.stock} />
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <h3 className="line-clamp-2 text-base leading-snug font-bold text-text transition-colors duration-200 group-hover:text-primary sm:text-lg">
          {/* The link is stretched over the whole card, so the card is one click target */}
          <Link
            to={PATHS.productDetails(product.id)}
            className="after:absolute after:inset-0 focus:outline-none"
          >
            {product.name}
          </Link>
        </h3>

        {/* Price & Action Indicator Footer */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/60 pt-3">
          <div className="flex flex-col">
            <span className="text-[11px] font-medium text-muted">السعر</span>
            <p className="text-lg font-extrabold tracking-tight text-primary sm:text-xl">
              {formatPrice(product.price)}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-slate-50/80 text-muted transition-all duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-surface"
          >
            <ArrowUpLeft size={17} />
          </span>
        </div>
      </div>
    </article>
  );
}
