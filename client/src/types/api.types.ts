// Shapes shared by every endpoint (see docs/api.md)

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

// Error body returned by the server on any failure
export interface ApiErrorBody {
  error: string;
  message: string;
  details?: Record<string, string>;
}
