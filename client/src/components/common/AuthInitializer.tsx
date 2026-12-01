import { useEffect } from "react";
import { refreshSession } from "@/api/refreshSession";
import { useAuthStore } from "@/store/auth.store";

// Restores the session on page load using the httpOnly refresh cookie
export default function AuthInitializer() {
  useEffect(() => {
    refreshSession().catch(() => {
      // A 401 already cleared the session inside refreshSession.
      // For network errors or 5xx the status is still "loading": treat the user as a guest
      // without wiping anything, so protected pages do not wait forever.
      const { status, clearSession } = useAuthStore.getState();
      if (status === "loading") clearSession();
    });
  }, []);

  return null;
}
