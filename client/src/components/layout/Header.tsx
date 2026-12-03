import { useEffect, useState } from "react";
import { Menu, ShoppingCart, X } from "lucide-react";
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
  { to: PATHS.customRequest, label: "طلب تصنيع مخصوص" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex w-full min-h-11 items-center whitespace-nowrap rounded-field px-3 text-sm font-medium transition-colors hover:text-primary md:inline-flex md:w-auto md:shrink-0 ${
    isActive ? "font-bold text-primary" : "text-text"
  }`;

const iconButtonClass =
  "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-field text-text transition-colors hover:text-primary";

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
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-2 px-4 py-2 md:flex-nowrap md:gap-4">
        <Link
          to={PATHS.home}
          onClick={closeMenu}
          className="me-auto shrink-0 font-heading text-xl font-bold whitespace-nowrap text-primary transition-opacity hover:opacity-90"
        >
          {siteConfig.name}
        </Link>

        {/* Cart + mobile menu toggle. Icon-only controls need an aria-label */}
        <div className="order-2 flex shrink-0 items-center gap-1 md:order-3">
          <NavLink
            to={PATHS.cart}
            className={`${iconButtonClass} relative`}
            aria-label={cartCount > 0 ? `السلة (${cartCount} قطعة)` : "السلة"}
          >
            <ShoppingCart aria-hidden="true" size={22} />
            {cartCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -inset-e-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-surface"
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
            {open ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
          </button>
        </div>

        <nav
          id="main-nav"
          aria-label="القائمة الرئيسية"
          className={`${
            open ? "block" : "hidden"
          } order-3 w-full border-t border-border/70 pt-2 md:order-2 md:block md:w-auto md:border-none md:pt-0`}
        >
          <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-1.5">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={"end" in link} className={linkClass} onClick={closeMenu}>
                  {link.label}
                </NavLink>
              </li>
            ))}

            {/* Nothing is rendered while the session is being restored, to avoid a login-link flicker */}
            {status === "guest" && (
              <li className="md:ms-1">
                <NavLink to={PATHS.login} className={linkClass} onClick={closeMenu}>
                  دخول
                </NavLink>
              </li>
            )}

            {status === "authenticated" && user && (
              <>
                {user.role === "admin" && (
                  <li>
                    <NavLink to={PATHS.admin} className={linkClass} onClick={closeMenu}>
                      لوحة التحكم
                    </NavLink>
                  </li>
                )}

                <li className="my-1 border-t border-border/60 pt-2 md:my-0 md:ms-2 md:flex md:items-center md:gap-2 md:border-s md:border-t-0 md:ps-3 md:pt-0">
                  <li>
                    <NavLink to={PATHS.orders} className={linkClass} onClick={closeMenu}>
                      طلباتي
                    </NavLink>
                  </li>
                  <span className="flex min-h-10 items-center px-3 text-sm whitespace-nowrap text-muted md:min-h-0 md:px-0">
                    مرحبًا، <bdi className="ms-1 font-semibold text-text">{user.username}</bdi>
                  </span>

                  <Button
                    variant="ghost"
                    size="sm"
                    loading={logout.isPending}
                    className="w-full justify-start px-3 md:w-auto md:justify-center"
                    onClick={() => {
                      closeMenu();
                      logout.mutate();
                    }}
                  >
                    خروج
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
