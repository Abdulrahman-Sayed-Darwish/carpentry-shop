import { ArrowUpLeft, MessageCircle, Package, Sparkles } from "lucide-react";
import { Link } from "react-router";
import { siteConfig } from "@/config/siteConfig";
import { PATHS } from "@/routes/paths";

export default function Footer() {
  const whatsappUrl = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}`
    : null;

  return (
    <footer className="mt-20 border-t border-border/80 bg-gradient-to-b from-surface to-slate-50/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Info Column */}
          <div className="space-y-4 md:col-span-5">
            <Link
              to={PATHS.home}
              className="group inline-flex items-center gap-2.5 font-heading text-xl font-extrabold tracking-tight text-primary transition-opacity hover:opacity-95 sm:text-2xl"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-black text-surface shadow-xs transition-transform duration-200 group-hover:scale-105"
              >
                {siteConfig.name.charAt(0)}
              </span>
              <span>{siteConfig.name}</span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-muted">{siteConfig.description}</p>
          </div>

          {/* Quick Links Column */}
          <nav aria-label="روابط سريعة" className="space-y-4 md:col-span-4">
            <h2 className="text-xs font-extrabold tracking-wider text-text uppercase">
              روابط سريعة
            </h2>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <Link
                  to={PATHS.products}
                  className="group inline-flex min-h-10 items-center gap-2 font-medium text-muted transition-colors hover:text-primary"
                >
                  <Package
                    aria-hidden="true"
                    size={16}
                    className="text-primary/75 transition-transform duration-200 group-hover:scale-110 group-hover:text-primary"
                  />
                  <span>المنتجات</span>
                </Link>
              </li>
              <li>
                <Link
                  to={PATHS.customRequest}
                  className="group inline-flex min-h-10 items-center gap-2 font-medium text-muted transition-colors hover:text-primary"
                >
                  <Sparkles
                    aria-hidden="true"
                    size={16}
                    className="text-primary/75 transition-transform duration-200 group-hover:scale-110 group-hover:text-primary"
                  />
                  <span>طلب تصنيع مخصوص</span>
                </Link>
              </li>
            </ul>
          </nav>

          {/* Direct Support / Custom Order CTA Column */}
          <div className="space-y-4 md:col-span-3">
            <h2 className="text-xs font-extrabold tracking-wider text-text uppercase">
              تواصل معنا
            </h2>
            <p className="text-xs leading-relaxed text-muted">
              عندك استفسار عن مقاس معين أو حابب تنفذ تصميم خاص؟ فريقنا جاهز لمساعدتك.
            </p>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-primary/25 bg-surface px-4 py-2 text-xs font-bold text-primary shadow-2xs transition-all duration-200 hover:border-primary hover:bg-primary hover:text-surface active:scale-[0.99] sm:text-sm"
              >
                <MessageCircle aria-hidden="true" size={16} />
                <span>تواصل عبر واتساب</span>
                <ArrowUpLeft aria-hidden="true" size={14} className="opacity-75" />
                <span className="sr-only"> (يفتح في نافذة جديدة)</span>
              </a>
            ) : (
              <Link
                to={PATHS.customRequest}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-primary/25 bg-surface px-4 py-2 text-xs font-bold text-primary shadow-2xs transition-all duration-200 hover:border-primary hover:bg-primary hover:text-surface active:scale-[0.99] sm:text-sm"
              >
                <Sparkles aria-hidden="true" size={16} />
                <span>ابعت فكرتك الآن</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-border/70 bg-surface/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()}{" "}
            <strong className="font-semibold text-text">{siteConfig.name}</strong>. جميع الحقوق
            محفوظة.
          </p>
          <p className="text-[11px] text-muted/80">صُنع بشغف وعناية لأجلك</p>
        </div>
      </div>
    </footer>
  );
}
