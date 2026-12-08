import { Link, NavLink, Outlet } from "react-router";
import { PATHS } from "@/routes/paths";
import Button from "../ui/Button";
import { Home, LogOut } from "lucide-react";
import { useLogout } from "@/hooks/useAuth";

interface AdminNavItem {
  to: string;
  label: string;
  end?: boolean;
}

const ADMIN_NAV: AdminNavItem[] = [
  { to: PATHS.admin, label: "الداشبورد", end: true },
  { to: PATHS.adminOrders, label: "الطلبات" },
];

// The active link is bold and filled, so it is not shown by colour alone
const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-11 items-center rounded-field px-3 hover:text-primary ${
    isActive ? "bg-background font-bold text-primary" : "text-text"
  }`;

export default function AdminLayout() {
  const logout = useLogout();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:inset-s-4 focus:top-4 focus:z-50 focus:rounded-field focus:bg-primary focus:px-4 focus:py-2 focus:text-surface"
      >
        تخطّي إلى المحتوى
      </a>

      <div className="mx-auto grid min-h-screen max-w-350 gap-6 px-4 py-6 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-card border border-border bg-surface p-3">
          <p className="px-3 py-2 font-heading text-lg font-bold text-primary">لوحة التحكم</p>

          <nav aria-label="قائمة لوحة التحكم">
            <ul className="flex flex-col gap-1">
              {ADMIN_NAV.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.end} className={linkClass}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-3 flex flex-col gap-1 border-t border-border pt-3">
            <Link
              to={PATHS.home}
              className="flex min-h-11 items-center gap-2 rounded-field px-3 text-text hover:text-primary"
            >
              <Home aria-hidden="true" size={18} />
              العودة للمتجر
            </Link>

            <Button
              variant="ghost"
              loading={logout.isPending}
              className="w-full justify-start px-3 text-muted hover:bg-danger/10 hover:text-danger"
              onClick={() => logout.mutate()}
            >
              <LogOut aria-hidden="true" size={18} />
              خروج
            </Button>
          </div>
        </aside>

        <main id="main" tabIndex={-1} className="min-w-0">
          <Outlet />
        </main>
      </div>
    </>
  );
}
