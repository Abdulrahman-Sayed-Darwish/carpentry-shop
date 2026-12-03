// Status values come from the server (docs/api.md). `as const` gives us the list and the type from one place.
export const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "in-progress",
  "delivered",
  "cancelled",
] as const;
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
