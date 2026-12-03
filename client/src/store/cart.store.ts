import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

// Same limit the server enforces per line (docs/api.md)
export const MAX_QUANTITY_PER_ITEM = 100;

// The cart stores only ids and quantities. Name, price and stock are read from the API
// when rendering, so a price change shows up immediately.
export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  // `max` is the product stock; the quantity never goes above it (or the server limit)
  addItem: (productId: string, quantity?: number, max?: number) => void;
  setQuantity: (productId: string, quantity: number, max?: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
}

const OBJECT_ID = /^[0-9a-fA-F]{24}$/;

function clampQuantity(quantity: number, max?: number): number {
  const limit = Math.min(max ?? MAX_QUANTITY_PER_ITEM, MAX_QUANTITY_PER_ITEM);
  return Math.max(1, Math.min(Math.floor(quantity), limit));
}

// localStorage can be edited by anyone, so persisted data is validated before use
function sanitizeItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];

  const seen = new Set<string>();
  const items: CartItem[] = [];

  for (const entry of value as unknown[]) {
    if (typeof entry !== "object" || entry === null) continue;
    const { productId, quantity } = entry as Record<string, unknown>;

    if (typeof productId !== "string" || !OBJECT_ID.test(productId)) continue;
    if (typeof quantity !== "number" || !Number.isFinite(quantity) || quantity < 1) continue;
    if (seen.has(productId)) continue; // one line per product

    seen.add(productId);
    items.push({ productId, quantity: clampQuantity(quantity) });
  }

  return items;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (productId, quantity = 1, max) =>
        set((state) => {
          const existing = state.items.find((item) => item.productId === productId);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === productId
                  ? { ...item, quantity: clampQuantity(item.quantity + quantity, max) }
                  : item,
              ),
            };
          }
          return { items: [...state.items, { productId, quantity: clampQuantity(quantity, max) }] };
        }),

      setQuantity: (productId, quantity, max) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId
              ? { ...item, quantity: clampQuantity(quantity, max) }
              : item,
          ),
        })),

      removeItem: (productId) =>
        set((state) => ({ items: state.items.filter((item) => item.productId !== productId) })),

      clear: () => set({ items: [] }),
    }),
    {
      name: "carpentry-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }), // never persist the functions
      merge: (persisted, current) => ({
        ...current,
        items: sanitizeItems((persisted as { items?: unknown } | undefined)?.items),
      }),
    },
  ),
);

// Total number of pieces (for the header badge). Returns a number, so it only re-renders when the count changes
export const useCartCount = () =>
  useCartStore((state) => state.items.reduce((total, item) => total + item.quantity, 0));
