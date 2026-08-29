export type ProductAvailabilityStatus = 'ACTIVE' | 'UNLISTED';

export interface ProductCategory {
  id?: string;
  slug: string;
  label: string;
  count?: number;
}

export interface ProductItem {
  id: string;
  name: string;
  pack?: string | null;
  unit: string;
  price: number;
  status: ProductAvailabilityStatus;
  favourite?: boolean;
  categoryId: string;
  category?: ProductCategory;
  supplierId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductListQuery {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  status?: ProductAvailabilityStatus;
  supplierId?: string;
}

export interface CreateProductPayload {
  name: string;
  pack?: string;
  unit: string;
  price: number;
  categoryId: string;
  status?: ProductAvailabilityStatus;
}

export interface UpdateProductPayload {
  name?: string;
  pack?: string;
  unit?: string;
  price?: number;
  categoryId?: string;
  status?: ProductAvailabilityStatus;
}

export interface BulkUpdateProductItem {
  id: string;
  name?: string;
  pack?: string;
  unit?: string;
  price?: number;
  categoryId?: string;
  status?: ProductAvailabilityStatus;
}
