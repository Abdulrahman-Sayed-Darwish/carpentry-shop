import { createBrowserRouter } from "react-router";
import AdminRoute from "@/components/common/AdminRoute";
import PageLoader from "@/components/common/PageLoader";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import RootLayout from "@/components/layout/RootLayout";
import { PATHS } from "@/routes/paths";
import GuestRoute from "@/components/common/GuestRoute";
import AdminLayout from "@/components/layout/AdminLayout";

// Pages are lazy-loaded; the layout and guards are always needed, so they are imported directly
export const router = createBrowserRouter([
  {
    hydrateFallbackElement: <PageLoader />,
    element: <RootLayout />,
    // Shown while the first lazy page loads (also silences the HydrateFallback warning)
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
        ],
      },

      {
        path: "*",
        lazy: async () => ({ Component: (await import("@/pages/NotFound")).default }),
      },
    ],
  },

  // ---- Admin dashboard: separate branch, outside RootLayout ----
  {
    // Shown while the first lazy admin page loads (covers everything under this route)
    hydrateFallbackElement: <PageLoader />,
    element: <ProtectedRoute />,
    children: [
      {
        element: <AdminRoute />,
        children: [
          {
            element: <AdminLayout />,
            path: PATHS.admin,
            children: [
              {
                index: true,
                lazy: async () => ({
                  Component: (await import("@/pages/admin/Dashboard")).default,
                }),
              },

              {
                path: PATHS.adminOrderRoute,
                lazy: async () => ({
                  Component: (await import("@/pages/admin/OrderDetails")).default,
                }),
              },
              {
                path: PATHS.adminOrders,
                lazy: async () => ({
                  Component: (await import("@/pages/admin/Orders")).default,
                }),
              },
            ],
          },
        ],
      },
    ],
  },
]);
