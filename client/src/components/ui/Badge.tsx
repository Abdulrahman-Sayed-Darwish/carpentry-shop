import type { ReactNode } from "react";

type Tone = "neutral" | "success" | "warning" | "danger";

const TONES: Record<Tone, string> = {
  neutral: "bg-background text-text border-border",
  success: "bg-surface text-success border-success",
  warning: "bg-surface text-warning border-warning",
  danger: "bg-surface text-danger border-danger",
};

export default function Badge({
  tone = "neutral",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-block rounded-field border px-2 py-0.5 text-xs font-medium ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}
