import { isAxiosError } from "axios";
import type { ApiErrorBody } from "@/types/api.types";

export function isNotFoundError(error: unknown): boolean {
  return isAxiosError(error) && error.response?.status === 404;
}

export interface ParsedApiError {
  message: string;
  fieldErrors: Record<string, string>;
}

// Turns any thrown error into a message for the user (the server already sends Arabic messages)
export function parseApiError(error: unknown): ParsedApiError {
  if (isAxiosError<ApiErrorBody>(error)) {
    if (error.response?.data?.message) {
      return {
        message: error.response.data.message,
        fieldErrors: error.response.data.details ?? {},
      };
    }
    // No response at all: network down or server unreachable
    if (!error.response) {
      return { message: "مفيش اتصال بالسيرفر، تأكد من النت وجرّب تاني", fieldErrors: {} };
    }
  }
  return { message: "حصل خطأ غير متوقع، جرّب تاني", fieldErrors: {} };
}
