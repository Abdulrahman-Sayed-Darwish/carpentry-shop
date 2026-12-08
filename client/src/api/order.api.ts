import { api } from "@/api/axios";
import { ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse, PaginatedResponse } from "@/types/api.types";
import type { CreateOrderPayload, Order, OrderFilters } from "@/types/order.types";
import type {
  AdminOrder,
  AdminOrderFilters,
  OrderStatus,
  PaymentStatus,
} from "@/types/order.types";
export const OrderApi = {
  async create(payload: CreateOrderPayload): Promise<Order> {
    const response = await api.post<ApiResponse<Order>>(ENDPOINTS.ORDERS.BASE, payload);
    return response.data.data;
  },

  async getMine(filters: OrderFilters = {}): Promise<PaginatedResponse<Order>> {
    const response = await api.get<PaginatedResponse<Order>>(ENDPOINTS.ORDERS.MY, {
      params: filters,
    });
    return response.data;
  },

  async getById(id: string): Promise<Order> {
    const response = await api.get<ApiResponse<Order>>(ENDPOINTS.ORDERS.BY_ID(id));
    return response.data.data;
  },

  // Customer can cancel only their own pending order
  async cancel(id: string): Promise<Order> {
    const response = await api.patch<ApiResponse<Order>>(ENDPOINTS.ORDERS.CANCEL(id));
    return response.data.data;
  },
};

/// admin

export const AdminOrderApi = {
  async getAll(filters: AdminOrderFilters = {}): Promise<PaginatedResponse<AdminOrder>> {
    const response = await api.get<PaginatedResponse<AdminOrder>>(ENDPOINTS.ORDERS.BASE, {
      params: filters,
    });
    return response.data;
  },
  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    const response = await api.patch<ApiResponse<Order>>(ENDPOINTS.ORDERS.STATUS(id), { status });
    return response.data.data;
  },
  async updatePayment(id: string, paymentStatus: PaymentStatus): Promise<Order> {
    const response = await api.patch<ApiResponse<Order>>(ENDPOINTS.ORDERS.PAYMENT(id), {
      paymentStatus,
    });
    return response.data.data;
  },
};
