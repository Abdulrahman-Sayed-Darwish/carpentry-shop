// Status values come from the server (docs/api.md). `as const` gives us the list and the type from one place.
export const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "in-progress",
  "delivered",
  "cancelled",
] as const;
// Mirrors ALLOWED_TRANSITIONS on the server (ordersController.js).
// It only decides which options to show; the server stays the final authority.
export const ORDER_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["in-progress", "cancelled"],
  "in-progress": ["delivered", "cancelled"],
  delivered: [],
  cancelled: [],
};
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const PAYMENT_STATUSES = ["unpaid", "paid"] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export interface ShippingAddress {
  name: string;
  phone: string;
  address: string;
}

// Name and unitPrice are a snapshot taken at purchase time
export interface OrderItem {
  product: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  user: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingAddress: ShippingAddress;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

// The client sends only ids and quantities; the server calculates prices
export interface CreateOrderItem {
  productId: string;
  quantity: number;
}

export interface CreateOrderPayload {
  items: CreateOrderItem[];
  shippingAddress: ShippingAddress;
  notes?: string;
}

// Query params accepted by GET /orders/my
export interface OrderFilters {
  page?: number;
  limit?: number;
}

// GET /orders (admin) populates the customer; it can be null if the account was deleted
export interface OrderCustomer {
  id: string;
  username: string;
  email?: string; // the seeded admin has no email
}

export interface AdminOrder extends Omit<Order, "user"> {
  user: OrderCustomer | null;
}

// "all" exists only in the URL. For the API, "all" means no status param at all
export interface AdminOrderFilters {
  page?: number;
  limit?: number;
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
}
