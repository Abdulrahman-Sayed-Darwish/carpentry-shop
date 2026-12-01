import { siteConfig } from "@/config/siteConfig";

const formatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

// 3500 -> "3,500 ج.م"
export function formatPrice(value: number): string {
  return `${formatter.format(value)} ${siteConfig.currency}`;
}
