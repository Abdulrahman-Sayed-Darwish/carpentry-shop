import axios, { isAxiosError } from "axios";
import { ENDPOINTS } from "@/api/endpoints";
import { queryClient } from "@/api/queryClient";
import { env } from "@/config/env";
import { useAuthStore } from "@/store/auth.store";
import type { ApiResponse } from "@/types/api.types";
import type { AuthSession } from "@/types/auth.types";

// The refresh request that is currently running (shared by every caller)
let inflight: Promise<AuthSession> | null = null;

// Uses plain axios (not the `api` instance) so it can never trigger the interceptors again
export function refreshSession(): Promise<AuthSession> {
  if (!inflight) {
    // At startup the status is "loading", so a failed refresh means "never logged in", not "expired"
    const wasAuthenticated = useAuthStore.getState().status === "authenticated";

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
        // Only a 401 means the refresh token is really invalid or expired.
        // Network errors and 5xx must not log the user out.
        if (isAxiosError(error) && error.response?.status === 401) {
          useAuthStore.getState().clearSession({ expired: wasAuthenticated });
          if (wasAuthenticated) queryClient.clear(); // drop the old user's cached data
        }
        throw error;
      })
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}
