import type { Order, OrderStatus } from "../types/order";

export const formatCurrency = (
  amount: number,
  currency = "GBP"
) => {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (date: string) => {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

export const getStatusLabel = (
  status: OrderStatus
) => {
  switch (status) {
    case "Delivered":
      return "Delivered";

    case "Pending":
      return "Pending";

    case "Confirmation_Needed":
      return "Confirmation Needed";

    default:
      return "";
  }
};

export const normalize = (text: string) =>
  text
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();

export const searchOrders = (
  orders: Order[],
  keyword: string
) => {
  const query = normalize(keyword);

  if (!query) return orders;

  return orders.filter((order) => {
    return (
      normalize(order.orderNumber).includes(query) ||
      normalize(order.supplier).includes(query)
    );
  });
};

export const sortOrders = (
  orders: Order[],
  sortBy: string
) => {
  const data = [...orders];

  switch (sortBy) {
    case "supplier":
      return data.sort((a, b) =>
        a.supplier.localeCompare(b.supplier)
      );

    case "price":
      return data.sort((a, b) => b.total - a.total);

    case "date-oldest":
      return data.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() -
          new Date(b.createdAt).getTime()
      );

    case "date-newest":
      return data.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );

    default:
      return data;
  }
};