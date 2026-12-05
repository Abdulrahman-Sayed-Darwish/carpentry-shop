import { z } from "zod";
import { OTHER_PRODUCT_TYPE } from "@/constants/productTypes";

// Form fields are strings (inputs always give strings). Empty means "not provided".
const dimension = z
  .string()
  .trim()
  .refine(
    (value) =>
      value === "" ||
      (Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= 10000),
    "المقاس لازم يكون رقم من 0 لـ 10000",
  );

// Same rules as POST /custom-requests (docs/api.md). The server stays the final authority.
export const customRequestSchema = z
  .object({
    name: z.string().trim().min(2, "الاسم حرفين على الأقل"),
    phone: z
      .string()
      .trim()
      .regex(/^01[0125][0-9]{8}$/, "رقم التليفون لازم يكون رقم مصري صحيح"),
    productType: z.string().min(1, "اختار نوع القطعة"),
    otherType: z.string().trim().max(100, "النوع طويل جدًا"),
    length: dimension,
    width: dimension,
    height: dimension,
    woodType: z.string().trim().max(100, "نوع الخشب طويل جدًا"),
    description: z.string().trim().max(2000, "الوصف طويل جدًا (2000 حرف كحد أقصى)"),
  })
  // "Other" needs the user to write the type (server rule: 2 to 100 chars)
  .refine((data) => data.productType !== OTHER_PRODUCT_TYPE || data.otherType.length >= 2, {
    message: "اكتب نوع القطعة",
    path: ["otherType"],
  });

export type CustomRequestValues = z.infer<typeof customRequestSchema>;
