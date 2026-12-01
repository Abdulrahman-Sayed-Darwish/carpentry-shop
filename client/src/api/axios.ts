import axios, { isAxiosError } from "axios";
import type { InternalAxiosRequestConfig } from "axios";
import { ENDPOINTS } from "@/api/endpoints";
import { refreshSession } from "@/api/refreshSession";
import { env } from "@/config/env";
import { useAuthStore } from "@/store/auth.store";

export const api = axios.create({
  baseURL: env.apiUrl,
  withCredentials: true, // needed so the refresh cookie is sent
});

// Attach the access token to every request
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

type RetryableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

// A 401 from these means "wrong credentials / no session", not "expired token"
const AUTH_PATHS: string[] = [
  ENDPOINTS.AUTH.LOGIN,
  ENDPOINTS.AUTH.REGISTER,
  ENDPOINTS.AUTH.REFRESH,
  ENDPOINTS.AUTH.LOGOUT,
];

api.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!isAxiosError(error) || !error.config) return Promise.reject(error);

    const original = error.config as RetryableConfig;
    const isAuthCall = AUTH_PATHS.includes(original.url ?? "");

    if (error.response?.status !== 401 || original._retry || isAuthCall) {
      return Promise.reject(error);
    }

    const currentToken = useAuthStore.getState().accessToken;
    // Guest (no token): a refresh cannot help
    if (!currentToken) return Promise.reject(error);

    original._retry = true; // retry once only, never loop

    // Another request already refreshed while this one was in flight: just retry
    if (original.headers.Authorization !== `Bearer ${currentToken}`) {
      return api(original);
    }

    try {
      await refreshSession();
      return api(original); // the request interceptor adds the new token
    } catch {
      return Promise.reject(error);
    }
  },
);
