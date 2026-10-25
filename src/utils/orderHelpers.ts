import type { Order, OrderStatus } from "../types/order";

export const formatCurrency = (amount: number | null | undefined, currency = "GBP") => {
  const safe = typeof amount === "number" && !isNaN(amount) ? amount : 0;
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(safe);
};

export const formatDate = (date: string | null | undefined) => {
  if (!date) return "-";
  const parsed = new Date(date);
  if (isNaN(parsed.getTime())) return "-";
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
};

export const getStatusLabel = (status: OrderStatus) => {
  switch (status) {
    case "Delivered":
      return "Delivered";

    case "Pending":
      return "Pending";

    case "Confirmation_Needed":
      return "Confirmation Needed";

    case "Paid":
      return "Paid";

    case "On Account":
      return "On Account";

    default:
      return status || "";
  }
};

export const normalize = (text: string | null | undefined) =>
  (text || "").trim().replace(/\s+/g, " ").toLowerCase();

export const searchOrders = (orders: Order[], keyword: string) => {
  const query = normalize(keyword);

  if (!query) return orders;

  return (orders || []).filter((order) => {
    const num = normalize(order?.orderNumber);
    const sup = normalize(order?.supplier);
    return num.includes(query) || sup.includes(query);
  });
};

export const sortOrders = (orders: Order[], sortBy: string) => {
  const data = [...(orders || [])];

  switch (sortBy) {
    case "supplier":
      return data.sort((a, b) => (a.supplier || "").localeCompare(b.supplier || ""));

    case "price":
      return data.sort((a, b) => (b.total || 0) - (a.total || 0));

    case "date-oldest":
      return data.sort((a, b) => {
        const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return timeA - timeB;
      });

    case "date-newest":
      return data.sort((a, b) => {
        const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return timeB - timeA;
      });

    default:
      return data;
  }
};