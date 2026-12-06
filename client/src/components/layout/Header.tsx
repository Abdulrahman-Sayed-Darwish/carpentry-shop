import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Package,
  ShoppingCart,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/config/siteConfig";
import { useLogout } from "@/hooks/useAuth";
import { PATHS } from "@/routes/paths";
import { useAuthStore } from "@/store/auth.store";
import { useCartCount } from "@/store/cart.store";

const NAV_LINKS = [
  { to: PATHS.home, label: "الرئيسية", end: true },
  { to: PATHS.products, label: "المنتجات" },
  { to: PATHS.customRequest, label: "طلب تصنيع مخصوص", isSpecial: true },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex w-full min-h-10 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm transition-all duration-200 md:inline-flex md:w-auto md:shrink-0 ${
    isActive
      ? "bg-primary/10 font-bold text-primary ring-1 ring-inset ring-primary/15"
      : "font-medium text-text/85 hover:bg-slate-100/80 hover:text-primary"
  }`;

const iconButtonClass =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-surface text-text shadow-2xs transition-all duration-200 hover:border-primary/40 hover:bg-primary/5 hover:text-primary active:scale-95";

export default function Header() {
  const [open, setOpen] = useState(false);
  const cartCount = useCartCount();
  const { pathname } = useLocation();
  const status = useAuthStore((state) => state.status);
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-surface/90 shadow-2xs backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 md:flex-nowrap md:gap-6">
        {/* Brand Logo / Name */}
        <Link
          to={PATHS.home}
          onClick={closeMenu}
          className="group me-auto flex shrink-0 items-center gap-2.5 font-heading text-xl font-extrabold tracking-tight whitespace-nowrap text-primary transition-opacity hover:opacity-95 sm:text-2xl"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-black text-surface shadow-xs transition-transform duration-200 group-hover:scale-105"
          >
            {siteConfig.name.charAt(0)}
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        {/* Cart + Mobile Menu Toggle */}
        <div className="order-2 flex shrink-0 items-center gap-2 md:order-3">
          <NavLink
            to={PATHS.cart}
            className={({ isActive }) =>
              `${iconButtonClass} relative ${
                isActive ? "border-primary/40 bg-primary/10 text-primary" : ""
              }`
            }
            aria-label={cartCount > 0 ? `السلة (${cartCount} قطعة)` : "السلة"}
          >
            <ShoppingCart aria-hidden="true" size={20} />
            {cartCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -inset-e-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[11px] font-extrabold text-surface tabular-nums shadow-xs ring-2 ring-surface"
              >
                {cartCount}
              </span>
            )}
          </NavLink>

          <button
            type="button"
            className={`${iconButtonClass} md:hidden`}
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>

        {/* Main Navigation */}
        <nav
          id="main-nav"
          aria-label="القائمة الرئيسية"
          className={`${
            open ? "block" : "hidden"
          } order-3 w-full border-t border-border/70 pt-3 pb-1 md:order-2 md:block md:w-auto md:border-none md:py-0`}
        >
          <ul className="flex flex-col gap-1.5 md:flex-row md:items-center md:gap-1.5">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={"end" in link} className={linkClass} onClick={closeMenu}>
                  {link.isSpecial && (
                    <Sparkles aria-hidden="true" size={15} className="shrink-0 text-primary" />
                  )}
                  <span>{link.label}</span>
                </NavLink>
              </li>
            ))}

            {/* Nothing is rendered while the session is being restored, to avoid a login-link flicker */}
            {status === "guest" && (
              <li className="mt-1 border-t border-border/60 pt-2 md:ms-2 md:mt-0 md:border-s md:border-t-0 md:ps-3 md:pt-0">
                <NavLink
                  to={PATHS.login}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition-all duration-200 md:w-auto ${
                      isActive
                        ? "bg-primary-dark text-surface shadow-xs"
                        : "bg-primary text-surface shadow-2xs hover:bg-primary-dark hover:shadow-xs"
                    }`
                  }
                >
                  <LogIn aria-hidden="true" size={16} />
                  <span>دخول</span>
                </NavLink>
              </li>
            )}

            {status === "authenticated" && user && (
              <>
                {user.role === "admin" && (
                  <li>
                    <NavLink to={PATHS.admin} className={linkClass} onClick={closeMenu}>
                      <LayoutDashboard aria-hidden="true" size={16} className="shrink-0" />
                      <span>لوحة التحكم</span>
                    </NavLink>
                  </li>
                )}

                <li>
                  <NavLink to={PATHS.orders} className={linkClass} onClick={closeMenu}>
                    <Package aria-hidden="true" size={16} className="shrink-0" />
                    <span>طلباتي</span>
                  </NavLink>
                </li>

                {/* User Account & Logout Group */}
                <li className="mt-1.5 flex flex-col gap-2 border-t border-border/60 pt-2.5 md:ms-2 md:mt-0 md:flex-row md:items-center md:gap-2.5 md:border-s md:border-t-0 md:ps-3.5 md:pt-0">
                  <div className="flex items-center gap-2 rounded-xl bg-slate-50/90 px-3 py-1.5 text-xs ring-1 ring-border/70 ring-inset">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <User aria-hidden="true" size={13} />
                    </span>
                    <span className="whitespace-nowrap text-muted">
                      مرحبًا، <bdi className="font-bold text-text">{user.username}</bdi>
                    </span>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    loading={logout.isPending}
                    className="w-full justify-start gap-1.5 rounded-xl px-3 text-muted hover:bg-danger/10 hover:text-danger md:w-auto md:justify-center"
                    onClick={() => {
                      closeMenu();
                      logout.mutate();
                    }}
                  >
                    <LogOut aria-hidden="true" size={15} />
                    <span>خروج</span>
                  </Button>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
