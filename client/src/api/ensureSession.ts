import { refreshSession } from "@/api/refreshSession";
import { useAuthStore } from "@/store/auth.store";
import { isTokenExpiringSoon } from "@/utils/jwt";

// For endpoints where the server treats an expired token as "guest" instead of answering 401
// (so the axios interceptor never gets a chance to refresh). Call it right before such a request.
export async function ensureFreshSession(): Promise<void> {
  const { status, accessToken } = useAuthStore.getState();
  if (status !== "authenticated" || !accessToken) return; // guests have nothing to refresh
  if (!isTokenExpiringSoon(accessToken)) return;

  try {
    await refreshSession();
  } catch {
    // 401: the session was cleared inside refreshSession and the request goes on as a guest.
    // Network error: the session is kept and the request itself will report the problem.
  }
}
