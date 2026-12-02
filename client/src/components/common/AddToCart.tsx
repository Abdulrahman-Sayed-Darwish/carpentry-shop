import { useState } from "react";
import { Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { Link } from "react-router";
import Button from "@/components/ui/Button";
import { PATHS } from "@/routes/paths";
import { MAX_QUANTITY_PER_ITEM, useCartStore } from "@/store/cart.store";
import type { Product } from "@/types/product.types";

const stepperButtonClass =
  "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-field border border-border bg-surface text-text transition-colors hover:border-primary/50 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40";

export default function AddToCart({ product }: { product: Product }) {
  const inCart = useCartStore(
    (state) => state.items.find((item) => item.productId === product.id)?.quantity ?? 0,
  );
  const addItem = useCartStore((state) => state.addItem);

  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState<number | null>(null);

  if (product.stock <= 0) {
    return (
      <Button disabled className="w-full">
        نفد من المخزون
      </Button>
    );
  }

  // What the customer can still add: stock minus what is already in the cart
  const limit = Math.min(product.stock, MAX_QUANTITY_PER_ITEM);
  const available = Math.max(limit - inCart, 0);
  const selected = Math.min(quantity, Math.max(available, 1));

  function changeQuantity(next: number) {
    setQuantity(next);
    setJustAdded(null);
  }

  function handleAdd() {
    addItem(product.id, selected, product.stock);
    setJustAdded(selected);
    setQuantity(1);
  }

  return (
    <div className="flex flex-col gap-3">
      {available > 0 ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div
            role="group"
            aria-label="الكمية"
            className="inline-flex w-fit items-center gap-1.5 rounded-field border border-border bg-surface/60 p-1"
          >
            <button
              type="button"
              className={stepperButtonClass}
              aria-label="تقليل الكمية"
              disabled={selected <= 1}
              onClick={() => changeQuantity(selected - 1)}
            >
              <Minus aria-hidden="true" size={18} />
            </button>

            <span
              aria-live="polite"
              className="min-w-10 px-2 text-center text-lg font-bold text-text tabular-nums"
            >
              {selected}
            </span>

            <button
              type="button"
              className={stepperButtonClass}
              aria-label="زيادة الكمية"
              disabled={selected >= available}
              onClick={() => changeQuantity(selected + 1)}
            >
              <Plus aria-hidden="true" size={18} />
            </button>
          </div>

          <Button
            size="lg"
            className="w-full sm:flex-1"
            disabled={available === 0}
            onClick={handleAdd}
          >
            <ShoppingCart aria-hidden="true" className="me-2" size={18} />
            أضف للسلة
          </Button>
        </div>
      ) : (
        <Button size="lg" className="w-full" disabled={available === 0} onClick={handleAdd}>
          أضف للسلة
        </Button>
      )}

      {available === 0 && (
        <p className="text-sm text-muted">
          عندك كل الكمية المتاحة من المنتج ده في السلة.{" "}
          <Link to={PATHS.cart} className="font-medium text-primary underline underline-offset-4">
            عرض السلة
          </Link>
        </p>
      )}

      {/* Live region: always in the DOM so screen readers announce the change */}
      <div role="status" className="min-h-5 text-sm text-success">
        {justAdded !== null && (
          <span className="inline-flex flex-wrap items-center gap-1.5">
            <Check aria-hidden="true" size={16} />
            <span>
              تمت إضافة <strong className="font-semibold tabular-nums">{justAdded}</strong> للسلة.
            </span>
            <Link
              to={PATHS.cart}
              className="font-medium text-primary underline underline-offset-4 hover:opacity-80"
            >
              عرض السلة
            </Link>
          </span>
        )}
      </div>
    </div>
  );
}
