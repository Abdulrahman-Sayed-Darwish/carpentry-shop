import { Link } from "react-router";
import { siteConfig } from "@/config/siteConfig";
import { PATHS } from "@/routes/paths";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto flex max-w-300 flex-col gap-6 px-4 py-8 md:flex-row md:justify-between">
        <div>
          <p className="font-heading text-lg font-bold text-primary">{siteConfig.name}</p>
          <p className="mt-1 max-w-sm text-sm text-muted">{siteConfig.description}</p>
        </div>

        <nav aria-label="روابط سريعة">
          <ul className="flex flex-col text-sm">
            <li>
              <Link
                to={PATHS.products}
                className="inline-flex min-h-11 items-center hover:text-primary"
              >
                المنتجات
              </Link>
            </li>
            <li>
              <Link
                to={PATHS.customRequest}
                className="inline-flex min-h-11 items-center hover:text-primary"
              >
                طلب تصنيع مخصوص
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <p className="border-t border-border py-4 text-center text-sm text-muted">
        © {new Date().getFullYear()} {siteConfig.name}
      </p>
    </footer>
  );
}
