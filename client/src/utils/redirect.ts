import { PATHS } from "@/routes/paths";

// Only allow internal paths. "//evil.com" or "https://..." must never be used as a redirect target.
export function getSafeRedirect(from: unknown): string {
  if (typeof from !== "string") return PATHS.home;
  if (!from.startsWith("/") || from.startsWith("//")) return PATHS.home;
  if (from.startsWith(PATHS.login) || from.startsWith(PATHS.register)) return PATHS.home;
  return from;
}
