import { useState } from "react";
import { Menu, ShoppingCart, X } from "lucide-react";
import { Link, NavLink } from "react-router";
import { siteConfig } from "@/config/siteConfig";
import { PATHS } from "@/routes/paths";
import { useAuthStore } from "@/store/auth.store";

const NAV_LINKS = [
  { to: PATHS.home, label: "الرئيسية", end: true },
  { to: PATHS.products, label: "المنتجات" },
  { to: PATHS.customRequest, label: "طلب تصنيع مخصوص" },
  { to: PATHS.login, label: "دخول" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex w-full min-h-11 items-center rounded-field px-3 transition-colors hover:text-primary md:inline-flex md:w-auto ${
    isActive ? "font-bold text-primary" : "text-text"
  }`;

const iconButtonClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-field transition-colors hover:text-primary";

export default function Header() {
  const [open, setOpen] = useState(false);
  const isLogedin = useAuthStore((state) => state.user);
  const authStatus = useAuthStore((state) => state.status);
  return (
    <header className="relative border-b border-border bg-surface">
      <div className="mx-auto flex max-w-300 items-center gap-2 px-4 py-2">
        <Link to={PATHS.home} className="me-auto font-heading text-xl font-bold text-primary">
          {siteConfig.name}
        </Link>

        {/* Cart + mobile menu toggle */}
        <div className="order-2 flex items-center gap-1 md:order-3">
          <NavLink to={PATHS.cart} className={iconButtonClass} aria-label="السلة">
            <ShoppingCart aria-hidden="true" size={22} />
          </NavLink>

          <button
            type="button"
            className={`${iconButtonClass} md:hidden`}
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </div>

        <nav
          id="main-nav"
          aria-label="القائمة الرئيسية"
          className={`absolute inset-x-0 top-full z-50 origin-top border-b border-border bg-surface px-4 py-2 shadow-lg transition-all duration-200 ease-out md:static md:order-2 md:w-auto md:border-none md:bg-transparent md:p-0 md:shadow-none ${
            open
              ? "pointer-events-auto visible translate-y-0 opacity-100"
              : "pointer-events-none invisible -translate-y-2 opacity-0 md:pointer-events-auto md:visible md:translate-y-0 md:opacity-100"
          }`}
        >
          <ul className="flex flex-col gap-1 md:flex-row md:items-center">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={"end" in link}
                  className={linkClass}
                  onClick={() => setOpen(false)}
                >
                  {link.to === PATHS.login ? (
                    authStatus === "loading" ? (
                      <span className="inline-block h-4 w-12 animate-pulse rounded" />
                    ) : authStatus === "authenticated" ? (
                      "خروج"
                    ) : (
                      "دخول"
                    )
                  ) : (
                    link.label
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
