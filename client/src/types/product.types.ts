import type { CategoryRef } from "./category.types";

export interface ProductDimensions {
  length?: number;
  width?: number;
  height?: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: CategoryRef;
  images: string[];
  price: number;
  stock: number;
  sku?: string;
  dimensions?: ProductDimensions;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Query params accepted by GET /products
export interface ProductFilters {
  page?: number;
  limit?: number;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}
