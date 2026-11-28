// Single source of truth for API paths (see docs/api.md).
// baseURL already contains "/api", so paths start from the resource.
// Query strings (page, search, ...) are sent via axios `params`, not built here.

export const ENDPOINTS = {
  HEALTH: "/health",

  AUTH: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
    REFRESH: "/auth/refresh",
    LOGOUT: "/auth/logout",
  },

  CATEGORIES: {
    BASE: "/categories",
    BY_ID: (id: string) => `/categories/${id}`,
  },

  WORKS: {
    BASE: "/works",
    BY_ID: (id: string) => `/works/${id}`,
  },

  PRODUCTS: {
    BASE: "/products",
    BY_ID: (id: string) => `/products/${id}`,
  },

  UPLOADS: {
    ADMIN: "/uploads",
    CUSTOMER: "/uploads/custom",
  },

  ORDERS: {
    BASE: "/orders",
    MY: "/orders/my",
    BY_ID: (id: string) => `/orders/${id}`,
    STATUS: (id: string) => `/orders/${id}/status`,
    PAYMENT: (id: string) => `/orders/${id}/payment`,
    CANCEL: (id: string) => `/orders/${id}/cancel`,
  },

  CUSTOM_REQUESTS: {
    BASE: "/custom-requests",
    MY: "/custom-requests/my",
    BY_ID: (id: string) => `/custom-requests/${id}`,
  },
} as const;
