// Single source of truth for frontend routes
export const PATHS = {
  home: "/",
  products: "/products",
  productDetails: (id: string) => `/products/${id}`,
  customRequest: "/custom-request",
  cart: "/cart",
  login: "/login",
} as const;
