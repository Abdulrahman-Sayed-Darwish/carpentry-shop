import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { AuthApi } from "@/api/auth.api";
import { PATHS } from "@/routes/paths";
import { useAuthStore } from "@/store/auth.store";

// On success the session is stored; the page then redirects because the store changed
export function useLogin() {
  const queryClient = useQueryClient();
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: AuthApi.login,
    onSuccess: (session) => {
      setSession(session);
      // Cached data was fetched as a guest (e.g. hidden products are admin-only): refetch it
      void queryClient.invalidateQueries();
    },
  });
}

export function useRegister() {
  const queryClient = useQueryClient();
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: AuthApi.register,
    onSuccess: (session) => {
      setSession(session);
      void queryClient.invalidateQueries();
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const clearSession = useAuthStore((state) => state.clearSession);

  return useMutation({
    mutationFn: AuthApi.logout,
    // onSettled runs on success AND failure: the user must be logged out locally either way
    onSettled: () => {
      // Go home first, otherwise a protected page would redirect to /login
      navigate(PATHS.home, { replace: true });
      clearSession();
      queryClient.clear(); // drop the old user's cached data
    },
  });
}
