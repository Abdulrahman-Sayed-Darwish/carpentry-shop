export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  parentCategory: string | null;
  createdAt: string;
  updatedAt: string;
}

// Populated category embedded inside products and works
export type CategoryRef = Pick<Category, "id" | "name" | "slug">;
