import { Helmet } from "react-helmet-async";

import { siteConfig } from "@/config/siteConfig";

import { useProducts } from "@/hooks/useProducts";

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
        {products.data?.data.map((p) => (
          <p className="mt-6">{p.price}</p>
        ))}
      </main>
    </>
  );
}
