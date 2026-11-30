import { Navigate, Outlet, useLocation } from "react-router";
import PageLoader from "@/components/common/PageLoader";
import { useAuthStore } from "@/store/auth.store";
import { getSafeRedirect } from "@/utils/redirect";

// Wraps pages meant for guests only (login, register)
export default function GuestRoute() {
  const status = useAuthStore((state) => state.status);
  const location = useLocation();

  // Wait for the silent refresh before deciding
  if (status === "loading") return <PageLoader />;

  // Already logged in (or just logged in): go back where the user wanted to go
  if (status === "authenticated") {
    const from = getSafeRedirect((location.state as { from?: unknown } | null)?.from);
    return <Navigate to={from} replace />;
  }

  return <Outlet />;
}
