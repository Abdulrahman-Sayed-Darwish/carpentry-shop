import { createBrowserRouter } from "react-router";
import AdminRoute from "@/components/common/AdminRoute";
import PageLoader from "@/components/common/PageLoader";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import RootLayout from "@/components/layout/RootLayout";
import { PATHS } from "@/routes/paths";
import GuestRoute from "@/components/common/GuestRoute";

// Pages are lazy-loaded; the layout and guards are always needed, so they are imported directly
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    // Shown while the first lazy page loads (also silences the HydrateFallback warning)
    hydrateFallbackElement: <PageLoader />,
    children: [
      // ---- Public pages (login and register MUST stay here, outside the guards) ----
      {
        path: PATHS.home,
        lazy: async () => ({ Component: (await import("@/pages/Home")).default }),
      },
      {
        path: PATHS.products,
        lazy: async () => ({ Component: (await import("@/pages/Products")).default }),
      },
      {
        path: PATHS.productRoute,
        lazy: async () => ({ Component: (await import("@/pages/ProductDetails")).default }),
      },
      {
        path: PATHS.cart,
        lazy: async () => ({ Component: (await import("@/pages/Cart")).default }),
      },
      {
        path: PATHS.customRequest,
        lazy: async () => ({ Component: (await import("@/pages/CustomRequest")).default }),
      },
      // Guests only (logged-in users are redirected away)
      {
        element: <GuestRoute />,
        children: [
          {
            path: PATHS.login,
            lazy: async () => ({ Component: (await import("@/pages/Login")).default }),
          },
          {
            path: PATHS.register,
            lazy: async () => ({ Component: (await import("@/pages/Register")).default }),
          },
        ],
      },

      // ---- Logged-in users only ----
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: PATHS.checkout,
            lazy: async () => ({ Component: (await import("@/pages/Checkout")).default }),
          },
          {
            path: PATHS.orders,
            lazy: async () => ({ Component: (await import("@/pages/Orders")).default }),
          },
          {
            path: PATHS.orderRoute,
            lazy: async () => ({ Component: (await import("@/pages/OrderDetails")).default }),
          },
          {
            path: PATHS.myCustomRequests,
            lazy: async () => ({ Component: (await import("@/pages/MyCustomRequests")).default }),
          },
          {
            path: PATHS.customRequestRoute,
            lazy: async () => ({
              Component: (await import("@/pages/CustomRequestDetails")).default,
            }),
          },

          // Admin only (must stay inside ProtectedRoute)
          {
            element: <AdminRoute />,
            children: [
              // TEMPORARY test route: delete when the admin dashboard exists
              {
                path: "/admin-test",
                lazy: async () => ({ Component: (await import("@/pages/Home")).default }),
              },
            ],
          },
        ],
      },

      {
        path: "*",
        lazy: async () => ({ Component: (await import("@/pages/NotFound")).default }),
      },
    ],
  },
]);
