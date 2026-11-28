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

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface transition-shadow focus-within:shadow-card-hover hover:shadow-card-hover">
      <div className="aspect-4/3 bg-background">
        {image ? (
          <img
            src={optimizeImage(image)}
            alt={product.name}
            width={600}
            height={450}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            لا توجد صورة
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-sm text-muted">{product.category.name}</p>

        <h3 className="text-lg">
          {/* The link is stretched over the whole card, so the card is one click target */}
          <Link
            to={PATHS.productDetails(product.id)}
            className="after:absolute after:inset-0 hover:text-primary"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-auto font-bold text-primary">{formatPrice(product.price)}</p>
        <StockBadge stock={product.stock} />
      </div>
    </article>
  );
}
