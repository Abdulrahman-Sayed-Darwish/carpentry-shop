// Single source of truth for frontend routes
export const PATHS = {
  home: "/",
  products: "/products",
  productDetails: (id: string) => `/products/${id}`,
  productsByCategory: (categoryId: string) => `/products?category=${categoryId}`,
  productRoute: "/products/:id", // route pattern used by the router
  customRequest: "/custom-request",
  cart: "/cart",
  checkout: "/checkout",
  orders: "/orders",
  orderDetails: (id: string) => `/orders/${id}`,
  orderRoute: "/orders/:id", // route pattern used by the router
  myCustomRequests: "/custom-requests",
  customRequestDetails: (id: string) => `/custom-requests/${id}`,
  customRequestRoute: "/custom-requests/:id", // route pattern used by the router
  login: "/login",
  register: "/register",
  admin: "/admin",
  adminOrders: "/admin/orders",
  adminOrderDetails: (id: string) => `/admin/orders/${id}`,
  adminOrderRoute: "/admin/orders/:id", // route pattern used by the router
} as const;
