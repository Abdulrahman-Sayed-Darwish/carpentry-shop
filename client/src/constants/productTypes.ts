// Options of the "piece type" select. The chosen label is sent as-is (the server accepts any 2-100 chars text)
export const OTHER_PRODUCT_TYPE = "أخرى";

export const PRODUCT_TYPE_OPTIONS = [
  "مطبخ",
  "باب",
  "غرفة نوم",
  "شباك",
  "دولاب",
  "ترابيزة",
  OTHER_PRODUCT_TYPE,
] as const;
