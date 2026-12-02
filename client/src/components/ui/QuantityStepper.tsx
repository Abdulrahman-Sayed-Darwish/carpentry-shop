import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  value: number;
  max: number;
  label: string; // spoken by screen readers, e.g. "كمية باب خشب"
  onChange: (value: number) => void;
}

const buttonClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-field border border-border bg-surface hover:text-primary disabled:cursor-not-allowed disabled:opacity-50";

export default function QuantityStepper({ value, max, label, onChange }: QuantityStepperProps) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-2">
      <button
        type="button"
        className={buttonClass}
        aria-label="تقليل الكمية"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Minus aria-hidden="true" size={18} />
      </button>

      <span aria-live="polite" className="min-w-10 text-center text-lg font-bold">
        {value}
      </span>

      <button
        type="button"
        className={buttonClass}
        aria-label="زيادة الكمية"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus aria-hidden="true" size={18} />
      </button>
    </div>
  );
}
