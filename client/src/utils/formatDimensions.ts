import type { ProductDimensions } from "@/types/product.types";

// { length: 210, width: 90, height: 4 } -> "210 × 90 × 4 سم" (null if nothing is set)
export function formatDimensions(dimensions?: ProductDimensions): string | null {
  if (!dimensions) return null;

  const values = [dimensions.length, dimensions.width, dimensions.height].filter(
    (value): value is number => typeof value === "number",
  );

  return values.length > 0 ? `${values.join(" × ")} سم` : null;
}
