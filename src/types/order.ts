export type OrderStatus =
  | "Delivered"
  | "Pending"
  | "Confirmation_Needed";

export interface Order {
  id: string;
  orderNumber: string;
  supplier: string;

  createdAt: string;

  items: number;

  total: number;

  currency: "GBP";

  status: OrderStatus;
}