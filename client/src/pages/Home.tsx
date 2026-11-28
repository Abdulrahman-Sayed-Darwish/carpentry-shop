import { Helmet } from "react-helmet-async";

import { siteConfig } from "@/config/siteConfig";

import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/common/ProductCard";

export default function Home() {
  // Temporary: proves frontend, backend and CORS work together
  const products = useProducts({ page: 1, limit: 3 });

  return (
    <>
      <Helmet>
        <title>{siteConfig.name}</title>
        <meta name="description" content={siteConfig.description} />
      </Helmet>

      <main className="mx-auto max-w-300 px-4 py-10">
        <h1 className="text-3xl text-primary">{siteConfig.name}</h1>
        <p className="mt-2 text-muted">{siteConfig.description}</p>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.data?.data.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
