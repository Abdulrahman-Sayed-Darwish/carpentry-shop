import { create } from "zustand";
import type { AuthSession, AuthUser } from "@/types/auth.types";

// "loading" until the silent refresh at startup finishes, so protected pages
// do not redirect to /login by mistake
type AuthStatus = "loading" | "authenticated" | "guest";

interface AuthState {
  status: AuthStatus;
  accessToken: string | null;
  user: AuthUser | null;
  // True only when a logged-in user lost the session (not for plain guests)
  sessionExpired: boolean;
  setSession: (session: AuthSession) => void;
  clearSession: (options?: { expired?: boolean }) => void;
  dismissSessionExpired: () => void;
}

// No `persist` on purpose: the access token lives in memory only (safe from XSS theft)
export const useAuthStore = create<AuthState>((set) => ({
  status: "loading",
  accessToken: null,
  user: null,
  sessionExpired: false,
  setSession: (session) =>
    set({
      status: "authenticated",
      accessToken: session.accessToken,
      user: session.user,
      sessionExpired: false,
    }),
  clearSession: (options) =>
    set({
      status: "guest",
      accessToken: null,
      user: null,
      sessionExpired: options?.expired ?? false,
    }),
  dismissSessionExpired: () => set({ sessionExpired: false }),
}));
