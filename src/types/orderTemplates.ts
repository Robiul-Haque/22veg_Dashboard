export interface TemplateProductItem {
  id: string;
  name: string;
  category?: string;
  pack?: string;
  unit: string;
  quantity: number;
}

export interface OrderTemplate {
  id: string;
  name: string;
  productCount: number;
  createdAt: string;
  lastUsed: string;
  products: string[]; // List of product names for summary
  items?: TemplateProductItem[]; // Detailed items with quantities and units
}

export interface CreateTemplateInput {
  name: string;
  items: TemplateProductItem[];
}