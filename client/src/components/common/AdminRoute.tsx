import { Navigate, Outlet } from "react-router";
import { PATHS } from "@/routes/paths";
import { useAuthStore } from "@/store/auth.store";

// Must be nested inside <ProtectedRoute />, which already handles loading and guests
export default function AdminRoute() {
  const role = useAuthStore((state) => state.user?.role);

  if (role !== "admin") return <Navigate to={PATHS.home} replace />;

  return <Outlet />;
}
