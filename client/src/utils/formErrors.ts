import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { parseApiError } from "@/utils/errors";

// Puts server field errors under their fields.
// `aliases` maps server keys to form field names when they differ (e.g. "contact.phone" -> "phone").
// Returns a general message only when the error is not about a specific field.
export function applyApiError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
  aliases: Record<string, Path<T>> = {},
): string | null {
  const { message, fieldErrors } = parseApiError(error);
  let handledByField = false;

  for (const [key, fieldMessage] of Object.entries(fieldErrors)) {
    const target = aliases[key] ?? fields.find((field) => field === key);
    if (target) {
      setError(target, { type: "server", message: fieldMessage });
      handledByField = true;
    }
  }

  return handledByField ? null : message;
}
