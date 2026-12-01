import { Navigate, Outlet, useLocation } from "react-router";
import PageLoader from "@/components/common/PageLoader";
import { PATHS } from "@/routes/paths";
import { useAuthStore } from "@/store/auth.store";

// Wraps routes that need a logged-in user (customer or admin)
export default function ProtectedRoute() {
  const status = useAuthStore((state) => state.status);
  const location = useLocation();

  // Wait for the silent refresh before deciding, otherwise logged-in users get kicked out on reload
  if (status === "loading") return <PageLoader />;

  if (status === "guest") {
    // Remember where the user wanted to go, so login can send them back
    return (
      <Navigate
        to={PATHS.login}
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  return <Outlet />;
}
