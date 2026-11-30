import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthApi } from "@/api/auth.api";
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
