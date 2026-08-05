export type SupplierOrderStatus =
  | "Placed in the last 24hrs"
  | "Delivery soon"
  | "Delivered"
  | "Credit Requested";

export type TabType =
  | "All Order History"
  | "Placed in the last 24hrs"
  | "Delivery soon"
  | "Delivered"
  | "Credit Requested"
  | "Invoices"
  | "Credit Note";

export interface OrderItem {
  id: string;
  name: string;
  category?: string;
  quantityDescription: string; // e.g. "10 x 1kg"
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface ClientInfo {
  name: string;
  address: string;
  phone: string;
  email?: string;
}

export interface DeliveryInfo {
  date: string;
  time: string;
  address: string;
  notes: string;
}

export interface SupplierOrder {
  id: string;
  orderNumber: string; // e.g. "#1200" or "#72648252"
  placedDate: string; // e.g. "Monday 19, 2026" or "05 Feb, 2025"
  placedTime?: string; // e.g. "12:12pm on 27/05/2026"
  itemsCount: number;
  client: ClientInfo;
  delivery: DeliveryInfo;
  totalPrice: number;
  status: SupplierOrderStatus;
  items: OrderItem[];
  statusNote?: string;
}
