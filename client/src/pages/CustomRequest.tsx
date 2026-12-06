import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Sparkles, Ruler, ShieldCheck, Clock } from "lucide-react";
import CustomRequestConfirmation from "@/components/custom-request/CustomRequestConfirmation";
import CustomRequestForm from "@/components/custom-request/CustomRequestForm";
import { siteConfig } from "@/config/siteConfig";
import type { CustomRequest } from "@/types/customRequest.types";

const HIGHLIGHTS = [
  {
    icon: Ruler,
    title: "مقاسات دقيقة",
    description: "تفصيل مخصص يناسب أبعاد غرفتك ومساحتك بالظبط",
  },
  {
    icon: Clock,
    title: "تسعير سريع",
    description: "مراجعة فورية لفكرتك والرد بسعر تقديري واضح",
  },
  {
    icon: ShieldCheck,
    title: "خامات مضمونة",
    description: "أجود أنواع الأخشاب والتشطيبات بأعلى دقة تنفيذ",
  },
];

export default function CustomRequestPage() {
  const [sent, setSent] = useState<CustomRequest | null>(null);

  return (
    <>
      <Helmet>
        <title>{`طلب تصنيع مخصوص | ${siteConfig.name}`}</title>
        <meta
          name="description"
          content="ابعتلنا مقاسات وتصميم القطعة اللي عايزها وهنتواصل معاك بسعر تقديري"
        />
      </Helmet>

      <div className="relative min-h-[82vh] overflow-hidden bg-gradient-to-b from-primary/[0.04] via-slate-50/40 to-transparent">
        {/* Subtle Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
          {sent ? (
            <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-10">
              <CustomRequestConfirmation request={sent} onReset={() => setSent(null)} />
            </div>
          ) : (
            <>
              {/* Hero Header */}
              <header className="mb-9 text-center sm:mb-11">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-surface/90 px-4 py-1.5 text-xs font-semibold text-primary shadow-2xs backdrop-blur-xs">
                  <Sparkles aria-hidden="true" size={14} className="text-primary" />
                  <span>خدمة التفصيل الخاص • بدون الحاجة لحساب</span>
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
                  صمّم قطعتك الفريدة
                </h1>

                <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  ابعتلنا نوع القطعة والمقاسات وفكرتك، وهنتواصل معاك بسعر تقديري مفصّل. مش محتاج تعمل
                  حساب عشان تبدأ.
                </p>
              </header>

              {/* Value Propositions Bar */}
              <section aria-label="مميزات التصنيع المخصوص" className="mb-8">
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
                    <li
                      key={title}
                      className="flex items-start gap-3 rounded-2xl border border-border/80 bg-surface/85 p-4 shadow-2xs backdrop-blur-xs transition-all duration-200 hover:border-primary/25 hover:bg-surface"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon aria-hidden="true" size={18} />
                      </div>
                      <div className="space-y-0.5">
                        <h2 className="text-sm font-bold text-text">{title}</h2>
                        <p className="text-xs leading-relaxed text-muted">{description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Main Form Card */}
              <main className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-9">
                <div className="mb-7 flex flex-col justify-between gap-2 border-b border-border/70 pb-5 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-lg font-bold text-text sm:text-xl">
                      تفاصيل التصميم المطلوب
                    </h2>
                    <p className="mt-1 text-xs text-muted sm:text-sm">
                      املأ البيانات المتاحة عندك، وفريقنا هيساعدك في أي تفاصيل ناقصة
                    </p>
                  </div>
                  <span className="w-fit rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-muted">
                    استغرق أقل من دقيقتين
                  </span>
                </div>

                <CustomRequestForm onSuccess={setSent} />
              </main>
            </>
          )}
        </div>
      </div>
    </>
  );
}
