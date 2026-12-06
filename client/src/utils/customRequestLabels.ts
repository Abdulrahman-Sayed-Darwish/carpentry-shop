import type { CustomRequestStatus } from "@/types/customRequest.types";

type Tone = "neutral" | "success" | "warning" | "danger";

// Text is always shown with the colour, so meaning never depends on colour alone
export const CUSTOM_REQUEST_STATUS_LABELS: Record<
  CustomRequestStatus,
  { label: string; tone: Tone }
> = {
  new: { label: "تم الاستلام", tone: "warning" },
  contacted: { label: "تم التواصل معاك", tone: "neutral" },
  quoted: { label: "تم التسعير", tone: "neutral" },
  "in-progress": { label: "قيد التصنيع", tone: "neutral" },
  delivered: { label: "تم التسليم", tone: "success" },
  cancelled: { label: "ملغي", tone: "danger" },
};
