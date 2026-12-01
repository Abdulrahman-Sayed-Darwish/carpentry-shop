import type { CategoryRef } from "./category.types";

// Portfolio item (display only, no price or stock)
export interface Work {
  id: string;
  title: string;
  category: CategoryRef;
  description: string;
  images: string[];
  createdAt: string;
  updatedAt: string;
}

// Query params accepted by GET /works
export interface WorkFilters {
  page?: number;
  limit?: number;
  category?: string;
}
