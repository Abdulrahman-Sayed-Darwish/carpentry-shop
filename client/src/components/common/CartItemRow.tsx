import { Trash2 } from "lucide-react";
import { Link } from "react-router";
import Button from "@/components/ui/Button";
import QuantityStepper from "@/components/ui/QuantityStepper";
import Skeleton from "@/components/ui/Skeleton";
import type { CartLine } from "@/hooks/useCartLines";
import { PATHS } from "@/routes/paths";
import { formatPrice } from "@/utils/formatPrice";
import { optimizeImage } from "@/utils/image";

interface CartItemRowProps {
  line: CartLine;
  onQuantityChange: (productId: string, quantity: number, max: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartItemRow({ line, onQuantityChange, onRemove }: CartItemRowProps) {
  const { product, status, quantity, productId } = line;

  if (status === "loading") return <Skeleton className="h-28 rounded-card" />;

  const name = product?.name ?? "منتج غير متاح";
  const image = product?.images[0];

  // Warning text for lines that cannot be ordered as they are
  let problem: string | null = null;
  if (status === "unavailable") problem = "المنتج ده مبقاش متاح، احذفه من السلة";
  else if (status === "out-of-stock") problem = "نفد من المخزون، احذفه من السلة";
  else if (status === "exceeds-stock" && product)
    problem = `المتاح من المنتج ده ${product.stock} بس`;
  else if (status === "error") problem = "تعذّر تحميل بيانات المنتج";

  return (
    <article
      className={`flex flex-col gap-4 rounded-card border bg-surface p-4 sm:flex-row ${
        problem ? "border-warning" : "border-border"
      }`}
    >
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-field bg-background">
        {image && (
          <img
            src={optimizeImage(image, 200)}
            alt={name}
            width={200}
            height={200}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <h2 className="text-lg">
          {product ? (
            <Link to={PATHS.productDetails(productId)} className="hover:text-primary">
              {name}
            </Link>
          ) : (
            name
          )}
        </h2>

        {product && status !== "unavailable" && (
          <p className="text-muted">{formatPrice(product.price)} للقطعة</p>
        )}

        {problem && <p className="text-sm text-warning">{problem}</p>}

        <div className="mt-auto flex flex-wrap items-center gap-4">
          {status === "ok" && product && (
            <>
              <QuantityStepper
                label={`كمية ${name}`}
                value={quantity}
                max={Math.min(product.stock, 100)}
                onChange={(value) => onQuantityChange(productId, value, product.stock)}
              />
              <p className="font-bold text-primary">{formatPrice(product.price * quantity)}</p>
            </>
          )}

          {status === "exceeds-stock" && product && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onQuantityChange(productId, product.stock, product.stock)}
            >
              اضبط الكمية على {product.stock}
            </Button>
          )}

          <Button
            variant="ghost"
            size="sm"
            aria-label={`حذف ${name} من السلة`}
            onClick={() => onRemove(productId)}
          >
            <Trash2 aria-hidden="true" size={16} />
            حذف
          </Button>
        </div>
      </div>
    </article>
  );
}
