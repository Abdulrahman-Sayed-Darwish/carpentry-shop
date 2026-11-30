import { z } from "zod";

// Same rules as the server (docs/api.md). The server stays the final authority.
export const loginSchema = z.object({
  identifier: z.string().trim().min(1, "اسم المستخدم أو الإيميل مطلوب"),
  password: z.string().min(1, "الباسورد مطلوب"),
});

export const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "اسم المستخدم 3 حروف على الأقل")
    .regex(/^[a-zA-Z0-9_]+$/, "حروف إنجليزية وأرقام وشرطة سفلية بس"),
  email: z.string().trim().email("الإيميل غير صحيح"),
  password: z.string().min(8, "الباسورد 8 حروف على الأقل"),
});

// Form types come from the schemas, so rules and types can never drift apart
export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
