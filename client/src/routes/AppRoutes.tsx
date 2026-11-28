import { createBrowserRouter } from "react-router";
import RootLayout from "@/components/layout/RootLayout";
import { PATHS } from "@/routes/paths";

// Pages are lazy-loaded; the layout is always needed, so it is imported directly
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: PATHS.home,
        lazy: async () => ({ Component: (await import("@/pages/Home")).default }),
      },
      {
        path: PATHS.productRoute,
        lazy: async () => ({ Component: (await import("@/pages/ProductDetails")).default }),
      },
      {
        path: PATHS.products,
        lazy: async () => ({ Component: (await import("@/pages/Products")).default }),
      },
      {
        path: "*",
        lazy: async () => ({ Component: (await import("@/pages/NotFound")).default }),
      },
    ],
  },
]);
