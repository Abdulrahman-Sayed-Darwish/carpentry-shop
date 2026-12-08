// Status values come from the server (docs/api.md)
export const CUSTOM_REQUEST_STATUSES = [
  "new",
  "contacted",
  "quoted",
  "in-progress",
  "delivered",
  "cancelled",
] as const;
export type CustomRequestStatus = (typeof CUSTOM_REQUEST_STATUSES)[number];

export interface CustomRequestDimensions {
  length?: number;
  width?: number;
  height?: number;
}

// GET /custom-requests/:id populates the owner; list and create return the plain id
export interface CustomRequestOwner {
  id: string;
  username: string;
  email?: string;
}
export interface CustomRequest {
  id: string;
  user: string | CustomRequestOwner | null; // null for guests  contact: { name: string; phone: string };
  contact: { name: string; phone: string };
  productType: string;
  dimensions?: CustomRequestDimensions;
  woodType: string;
  designImages: string[];
  description: string;
  estimatedPrice: number | null; // the admin sets it after reviewing the request
  status: CustomRequestStatus;
  createdAt: string;
  updatedAt: string;
}

// status, estimatedPrice and user are never sent: the server decides them
export interface CreateCustomRequestPayload {
  contact: { name: string; phone: string };
  productType: string;
  dimensions?: CustomRequestDimensions;
  woodType?: string;
  designImages?: string[];
  description?: string;
}
