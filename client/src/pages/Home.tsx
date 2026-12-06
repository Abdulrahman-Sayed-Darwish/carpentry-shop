import { Helmet } from "react-helmet-async";
import { ArrowLeft, Award, Compass, Hammer, Layers, Sparkles, TreePine } from "lucide-react";
import { Link } from "react-router";
import { CardGrid, CardGridSkeleton } from "@/components/common/CardGrid";
import ProductCard from "@/components/common/ProductCard";
import QueryBoundary from "@/components/common/QueryBoundary";
import Section from "@/components/common/Section";
import WorkCard from "@/components/common/WorkCard";
import Skeleton from "@/components/ui/Skeleton";
import { siteConfig } from "@/config/siteConfig";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import { useWorks } from "@/hooks/useWorks";
import { PATHS } from "@/routes/paths";

const CRAFT_PILLARS = [
  {
    icon: TreePine,
    title: "خشب طبيعي 100%",
    description: "ننتقي أجود الأخشاب الطبيعية المعالجة لضمان المتانة والعمر الطويل.",
  },
  {
    icon: Compass,
    title: "مقاسات تناسب مساحتك",
    description: "كل قطعة بتتفصل بأبعاد دقيقة تلائم زوايا وديكور بيتك.",
  },
  {
    icon: Hammer,
    title: "حرفية وتشطيب يدوي",
    description: "اهتمام بأدق التفاصيل واللمسات النهائية بأيدي أمهر الصنايعية.",
  },
];

export default function Home() {
  const categories = useCategories();
  const works = useWorks({ limit: 4 });
  const products = useProducts({ limit: 4 });

  return (
    <>
      <Helmet>
        <title>{siteConfig.name}</title>
        <meta name="description" content={siteConfig.description} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary text-surface">
        {/* Subtle Decorative Radial Highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -start-24 -top-32 h-96 w-96 rounded-full bg-white/[0.06] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute end-0 -bottom-32 h-80 w-[32rem] rounded-full bg-accent/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:py-28">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-surface backdrop-blur-xs sm:text-sm">
              <Sparkles aria-hidden="true" size={15} className="text-accent" />
              <span>تفصيل يدوي وتصميمات عصرية من الخشب الطبيعي</span>
            </div>

            <h1 className="font-heading text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.15]">
              أثاث خشب طبيعي،{" "}
              <span className="relative inline-block text-white/95 underline decoration-accent/70 decoration-4 underline-offset-8">
                بتصميمك أنت
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-surface/85 sm:text-lg">
              {siteConfig.description}
            </p>

            {/* Primary & Secondary Hero CTAs */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to={PATHS.customRequest}
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-surface px-7 text-sm font-extrabold text-primary shadow-md transition-all duration-200 hover:scale-[1.01] hover:bg-white hover:shadow-lg active:scale-[0.99] sm:text-base"
              >
                <Sparkles aria-hidden="true" size={18} />
                <span>اطلب تصميم مخصوص</span>
              </Link>

              <Link
                to={PATHS.products}
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 text-sm font-bold text-surface backdrop-blur-xs transition-all duration-200 hover:border-white/45 hover:bg-white/15 sm:text-base"
              >
                <span>تصفّح المنتجات الجاهزة</span>
                <ArrowLeft aria-hidden="true" size={17} />
              </Link>
            </div>
          </div>

          {/* Craftsmanship Pillars Strip */}
          <div className="mt-14 grid grid-cols-1 gap-4 border-t border-white/15 pt-8 sm:grid-cols-3 lg:mt-16">
            {CRAFT_PILLARS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xs"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-surface">
                  <Icon aria-hidden="true" size={20} />
                </div>
                <div className="space-y-1">
                  <h2 className="text-sm font-bold text-surface sm:text-base">{title}</h2>
                  <p className="text-xs leading-relaxed text-surface/75">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Flow */}
      <div className="bg-gradient-to-b from-slate-50/60 via-transparent to-transparent">
        {/* Categories Section */}
        <Section id="categories" title="الأقسام">
          <QueryBoundary
            isLoading={categories.isLoading}
            isError={categories.isError}
            isEmpty={categories.data?.length === 0}
            onRetry={() => categories.refetch()}
            emptyTitle="لا توجد أقسام حاليًا"
            skeleton={
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {Array.from({ length: 4 }, (_, index) => (
                  <Skeleton key={index} className="h-28 rounded-3xl" />
                ))}
              </div>
            }
          >
            <ul className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
              {categories.data?.map((category) => (
                <li key={category.id}>
                  <Link
                    to={PATHS.productsByCategory(category.id)}
                    className="group relative flex min-h-28 flex-col items-center justify-center gap-2.5 overflow-hidden rounded-3xl border border-border bg-surface p-5 text-center shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-gradient-to-b hover:from-primary/[0.04] hover:to-surface hover:shadow-md"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-surface"
                    >
                      <Layers size={18} />
                    </span>
                    <span className="font-heading text-base font-extrabold text-text transition-colors group-hover:text-primary sm:text-lg">
                      {category.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </QueryBoundary>
        </Section>

        {/* Latest Works Section */}
        <div className="border-y border-border/60 bg-slate-50/50">
          <Section id="works" title="أحدث أعمالنا">
            <QueryBoundary
              isLoading={works.isLoading}
              isError={works.isError}
              isEmpty={works.data?.data.length === 0}
              onRetry={() => works.refetch()}
              emptyTitle="لا توجد أعمال حاليًا"
              skeleton={<CardGridSkeleton />}
            >
              <CardGrid>
                {works.data?.data.map((work) => (
                  <li key={work.id}>
                    <WorkCard work={work} />
                  </li>
                ))}
              </CardGrid>
            </QueryBoundary>
          </Section>
        </div>

        {/* Latest Products Section */}
        <Section id="products" title="أحدث المنتجات" linkTo={PATHS.products}>
          <QueryBoundary
            isLoading={products.isLoading}
            isError={products.isError}
            isEmpty={products.data?.data.length === 0}
            onRetry={() => products.refetch()}
            emptyTitle="لا توجد منتجات حاليًا"
            skeleton={<CardGridSkeleton />}
          >
            <CardGrid>
              {products.data?.data.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </CardGrid>
          </QueryBoundary>
        </Section>

        {/* Bottom Custom Design Banner */}
        <div className="mx-auto max-w-7xl px-4 pt-6 pb-4 sm:px-6">
          <aside className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-l from-primary/[0.08] via-surface to-surface p-7 shadow-xs sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                  <Award aria-hidden="true" size={16} />
                  <span>خدمة التفصيل الخاص</span>
                </div>
                <h2 className="font-heading text-2xl font-extrabold text-text sm:text-3xl">
                  عندك صورة أو فكرة قطعة في بالك؟
                </h2>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  ابعتلنا المقاسات والتصميم اللي يناسب بيتك، وهننفذهالك بأعلى جودة وأفضل سعر تقديري.
                </p>
              </div>

              <Link
                to={PATHS.customRequest}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-primary px-7 text-sm font-extrabold text-surface shadow-sm transition-all duration-200 hover:bg-primary-dark hover:shadow-md active:scale-[0.99] sm:text-base"
              >
                <Sparkles aria-hidden="true" size={18} />
                <span>ابدأ تصميم قطعتك الآن</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
