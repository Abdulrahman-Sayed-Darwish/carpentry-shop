import type { ButtonHTMLAttributes } from "react";
import { LoaderCircle } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-primary text-surface hover:bg-primary-dark",
  secondary: "border border-primary text-primary hover:bg-background",
  ghost: "text-primary hover:bg-background",
  danger: "bg-danger text-surface hover:opacity-90",
};

// Touch targets stay at least 44px (min-h-11) on mobile
const SIZES: Record<Size, string> = {
  sm: "min-h-11 px-3 text-sm md:min-h-9",
  md: "min-h-11 px-5",
  lg: "min-h-12 px-8 text-lg",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

export default function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-field font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {loading && <LoaderCircle aria-hidden="true" size={18} className="animate-spin" />}
      {children}
    </button>
  );
}
