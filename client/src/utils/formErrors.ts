import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { parseApiError } from "@/utils/errors";

// Puts server field errors under their fields.
// Returns a general message only when the error is not about a specific field.
export function applyApiError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
): string | null {
  const { message, fieldErrors } = parseApiError(error);
  let handledByField = false;

  for (const field of fields) {
    const fieldMessage = fieldErrors[field];
    if (fieldMessage) {
      setError(field, { type: "server", message: fieldMessage });
      handledByField = true;
    }
  }

  return handledByField ? null : message;
}
