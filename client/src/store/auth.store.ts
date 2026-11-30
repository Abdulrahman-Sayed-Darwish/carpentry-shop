import { create } from "zustand";
import type { AuthSession, AuthUser } from "@/types/auth.types";

// "loading" until the silent refresh at startup finishes, so protected pages
// do not redirect to /login by mistake
type AuthStatus = "loading" | "authenticated" | "guest";

interface AuthState {
  status: AuthStatus;
  accessToken: string | null;
  user: AuthUser | null;
  setSession: (session: AuthSession) => void;
  clearSession: () => void;
}

// No `persist` on purpose: the access token lives in memory only (safe from XSS theft)
export const useAuthStore = create<AuthState>((set) => ({
  status: "loading",
  accessToken: null,
  user: null,
  setSession: (session) =>
    set({ status: "authenticated", accessToken: session.accessToken, user: session.user }),
  clearSession: () => set({ status: "guest", accessToken: null, user: null }),
}));
