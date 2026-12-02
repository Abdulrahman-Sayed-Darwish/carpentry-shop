import { z } from "zod";

// Same rules as POST /orders on the server (docs/api.md). The server stays the final authority.
export const checkoutSchema = z.object({
  shippingAddress: z.object({
    name: z.string().trim().min(2, "الاسم حرفين على الأقل"),
    phone: z
      .string()
      .trim()
      .regex(/^01[0125][0-9]{8}$/, "رقم التليفون لازم يكون رقم مصري صحيح"),
    address: z.string().trim().min(5, "العنوان قصير جدًا"),
  }),
  notes: z.string().trim().max(500, "الملاحظات طويلة جدًا").optional(),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;
