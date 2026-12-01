import { Helmet } from "react-helmet-async";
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

      <section className="bg-primary text-surface">
        <div className="mx-auto max-w-300 px-4 py-16 md:py-24">
          <h1 className="max-w-2xl text-3xl md:text-5xl">أثاث خشب طبيعي، بتصميمك أنت</h1>
          <p className="mt-4 max-w-xl text-lg">{siteConfig.description}</p>
          <Link
            to={PATHS.customRequest}
            className="mt-8 inline-flex min-h-12 items-center rounded-field bg-surface px-8 font-bold text-primary hover:opacity-90"
          >
            اطلب تصميم مخصوص
          </Link>
        </div>
      </section>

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
                <Skeleton key={index} className="h-24 rounded-card" />
              ))}
            </div>
          }
        >
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.data?.map((category) => (
              <li key={category.id}>
                <Link
                  to={PATHS.productsByCategory(category.id)}
                  className="flex min-h-24 items-center justify-center rounded-card border border-border bg-surface p-4 text-center font-heading text-lg font-bold transition-shadow hover:text-primary hover:shadow-card-hover"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </QueryBoundary>
      </Section>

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
    </>
  );
}
