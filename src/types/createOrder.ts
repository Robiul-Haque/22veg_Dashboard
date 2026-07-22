// types/createOrder.ts

export interface ProductVariant {
    id: string;
    name: string;
    price: number;
    stock: number;
}

export interface Product {
    id: string;

    name: string;

    category: string;

    image: string;

    badge?: string;

    variants: ProductVariant[];
}

export interface SelectedProduct {
    productId: string;

    variantId: string;

    quantity: number;
}

export interface OrderSummary {
    subtotal: number;

    vat: number;

    shipping: number;

    total: number;
}

export type CreateOrderStep =
    | "overview"
    | "products"
    | "compare"
    | "summary"
    | "payment";

export interface CompareFeature {
    label: string;
    value: string;
}

export interface CompareProduct {
    id: string;

    supplier: string;

    supplierTag?: string;

    total: number;

    currency: string;

    features: CompareFeature[];
}
export interface SummaryItem {
    id: string;

    name: string;

    variant: string;

    quantity: number;

    price: number;

    total: number;
}