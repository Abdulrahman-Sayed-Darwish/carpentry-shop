import { useState } from "react";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, ShoppingCart } from "lucide-react";
import { Link } from "react-router";
import Button from "@/components/ui/Button";
import { PATHS } from "@/routes/paths";
import { MAX_QUANTITY_PER_ITEM, useCartStore } from "@/store/cart.store";
import type { Product } from "@/types/product.types";

const stepperButtonClass =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-surface text-text shadow-2xs transition-all duration-150 hover:border-primary/40 hover:bg-primary/5 hover:text-primary active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border/80 disabled:hover:bg-surface disabled:hover:text-text";

export default function AddToCart({ product }: { product: Product }) {
  const inCart = useCartStore(
    (state) => state.items.find((item) => item.productId === product.id)?.quantity ?? 0,
  );
  const addItem = useCartStore((state) => state.addItem);

  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState<number | null>(null);

  if (product.stock <= 0) {
    return (
      <Button disabled size="lg" className="w-full rounded-xl opacity-75">
        نفد من المخزون حالياً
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
    <div className="flex flex-col gap-3.5">
      {/* Subtle In-Cart Indicator when user already has items in cart */}
      {inCart > 0 && available > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-primary/15 bg-primary/[0.04] px-3.5 py-2 text-xs font-medium text-text">
          <span className="inline-flex items-center gap-1.5 text-muted">
            <ShoppingBag aria-hidden="true" size={14} className="text-primary" />
            <span>
              في سلتك حالياً:{" "}
              <strong className="font-bold text-primary tabular-nums">{inCart}</strong>{" "}
              {inCart === 1 ? "قطعة" : "قطع"}
            </span>
          </span>
          <span className="text-[11px] text-muted">
            متاح إضافة <strong className="font-semibold text-text tabular-nums">{available}</strong>
          </span>
        </div>
      )}

      {/* Main Stepper + CTA Row */}
      {available > 0 ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
          <div
            role="group"
            aria-label="الكمية"
            className="inline-flex w-full items-center justify-between gap-2 rounded-2xl border border-border bg-slate-50/80 p-1.5 sm:w-auto sm:justify-start"
          >
            <button
              type="button"
              className={stepperButtonClass}
              aria-label="تقليل الكمية"
              disabled={selected <= 1}
              onClick={() => changeQuantity(selected - 1)}
            >
              <Minus aria-hidden="true" size={16} />
            </button>

            <span
              aria-live="polite"
              className="min-w-11 px-2 text-center text-base font-extrabold text-text tabular-nums sm:text-lg"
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
              <Plus aria-hidden="true" size={16} />
            </button>
          </div>

          <Button
            size="lg"
            className="min-h-13 w-full rounded-2xl shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.99] sm:flex-1"
            disabled={available === 0}
            onClick={handleAdd}
          >
            <ShoppingCart aria-hidden="true" className="me-2" size={18} />
            <span>أضف للسلة</span>
          </Button>
        </div>
      ) : (
        <div className="space-y-2.5">
          <Button size="lg" className="w-full rounded-2xl" disabled onClick={handleAdd}>
            تم الوصول للحد الأقصى في السلة
          </Button>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 text-xs font-medium text-amber-900">
            <span>عندك كل الكمية المتاحة من المنتج ده في السلة.</span>
            <Link
              to={PATHS.cart}
              className="inline-flex shrink-0 items-center gap-1 font-bold text-primary underline-offset-4 hover:underline"
            >
              <span>عرض السلة</span>
              <ArrowLeft aria-hidden="true" size={13} />
            </Link>
          </div>
        </div>
      )}

      {/* Live region: always in the DOM so screen readers announce the change */}
      <div role="status" className="min-h-0">
        {justAdded !== null && (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-success/25 bg-success/10 px-3.5 py-2.5 text-xs font-medium text-success sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success text-white">
                <Check aria-hidden="true" size={12} strokeWidth={3} />
              </span>
              <span>
                تمت إضافة <strong className="font-extrabold tabular-nums">{justAdded}</strong> للسلة
              </span>
            </span>

            <Link
              to={PATHS.cart}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-bold text-primary shadow-2xs transition-colors hover:bg-white"
            >
              <span>عرض السلة</span>
              <ArrowLeft aria-hidden="true" size={13} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
