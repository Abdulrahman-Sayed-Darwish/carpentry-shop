import axios from "axios";
import { ENDPOINTS } from "@/api/endpoints";
import { env } from "@/config/env";
import { useAuthStore } from "@/store/auth.store";
import type { ApiResponse } from "@/types/api.types";
import type { AuthSession } from "@/types/auth.types";

// The refresh request that is currently running (shared by every caller)
let inflight: Promise<AuthSession> | null = null;

// Uses plain axios (not the `api` instance) so it can never trigger the interceptors again
export function refreshSession(): Promise<AuthSession> {
  if (!inflight) {
    inflight = axios
      .post<ApiResponse<AuthSession>>(`${env.apiUrl}${ENDPOINTS.AUTH.REFRESH}`, undefined, {
        withCredentials: true,
      })
      .then((response) => {
        const session = response.data.data;
        useAuthStore.getState().setSession(session);
        return session;
      })
      .catch((error: unknown) => {
        useAuthStore.getState().clearSession();
        throw error;
      })
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}
