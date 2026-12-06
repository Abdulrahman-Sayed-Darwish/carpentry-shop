import { useId } from "react";
import type { ComponentProps } from "react";

interface SelectProps extends ComponentProps<"select"> {
  label: string;
  error?: string;
}

export default function Select({
  label,
  error,
  className = "",
  id,
  children,
  ...rest
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const errorId = `${selectId}-error`;

  return (
    <div className={className}>
      <label htmlFor={selectId} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <select
        id={selectId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`min-h-11 w-full rounded-field border bg-surface px-3 ${
          error ? "border-danger" : "border-border"
        }`}
        {...rest}
      >
        {children}
      </select>
      {error && (
        <p id={errorId} className="mt-1 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
