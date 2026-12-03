import { useId } from "react";
import type { ComponentProps } from "react";

interface TextareaProps extends ComponentProps<"textarea"> {
  label: string;
  error?: string;
}

export default function Textarea({ label, error, className = "", id, ...rest }: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const errorId = `${textareaId}-error`;

  return (
    <div className={className}>
      <label htmlFor={textareaId} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <textarea
        id={textareaId}
        rows={3}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-field border bg-surface px-3 py-2 ${
          error ? "border-danger" : "border-border"
        }`}
        {...rest}
      />
      {error && (
        <p id={errorId} className="mt-1 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
