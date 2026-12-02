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
  login: "/login",
  register: "/register",
  admin: "/admin",
} as const;
