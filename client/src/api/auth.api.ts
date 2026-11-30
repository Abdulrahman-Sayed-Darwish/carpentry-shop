import { api } from "@/api/axios";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse } from "@/types/api.types";
import type { AuthSession, LoginPayload, RegisterPayload } from "@/types/auth.types";

export const AuthApi = {
  async login(payload: LoginPayload): Promise<AuthSession> {
    const response = await api.post<ApiResponse<AuthSession>>(ENDPOINTS.AUTH.LOGIN, payload);
    return response.data.data;
  },

  async register(payload: RegisterPayload): Promise<AuthSession> {
    const response = await api.post<ApiResponse<AuthSession>>(ENDPOINTS.AUTH.REGISTER, payload);
    return response.data.data;
  },

  // The refresh cookie is sent automatically (withCredentials)
  async refresh(): Promise<AuthSession> {
    const response = await api.post<ApiResponse<AuthSession>>(ENDPOINTS.AUTH.REFRESH);
    return response.data.data;
  },

  async logout(): Promise<void> {
    await api.post(ENDPOINTS.AUTH.LOGOUT);
  },
};
