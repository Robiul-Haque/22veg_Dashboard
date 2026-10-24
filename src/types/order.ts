import type { SupplierOrder, SupplierOrderStatus } from './supplierOrder';
import type { Order as DashboardOrder } from '../components/venueDashboard/OrderRow';

export type OrderStatus = | "Delivered" | "Pending" | "Confirmation_Needed" | "Paid" | "On Account";

export interface Order {
  id: string;
  orderNumber: string;
  supplier: string;
  createdAt: string;
  items: number;
  total: number;
  currency: "GBP";
  status: OrderStatus;
  raw?: BackendOrder;
}

export interface BackendOrderItem {
  id: string;
  orderId?: string;
  productId?: string;
  name?: string;
  productName?: string;
  quantity: number;
  quantityDescription?: string;
  unitPrice: number;
  totalPrice: number;
  product?: {
    id: string;
    name: string;
    unit?: string;
    price?: number;
    category?: {
      id: string;
      label: string;
    };
  };
}

export interface BackendOrderVenue {
  id: string;
  email?: string;
  fullName?: string;
  role?: string;
  company?: {
    id?: string;
    companyName?: string;
    businessType?: string;
    address?: string;
    city?: string;
    postalCode?: string;
    phone?: string;
  };
}

export interface BackendOrder {
  id: string;
  orderNumber: string;
  status: 'PENDING' | 'CONFIRMED' | 'DELIVERED' | 'CANCELLED' | string;
  subtotal: number;
  deliveryFee: number;
  vat: number;
  total: number;
  discount?: number;
  currency: string;
  deliveryDate?: string | null;
  deliveryTime?: string | null;
  deliveryAddr?: string | null;
  deliveryNotes?: string | null;
  createdAt: string;
  updatedAt: string;
  venueId?: string;
  supplierId?: string;
  venue?: BackendOrderVenue;
  supplier?: {
    id?: string;
    fullName?: string;
    email?: string;
    company?: {
      companyName?: string;
      tradingName?: string;
      address?: string;
      city?: string;
    };
  };
  creditStatus?: string;
  items: BackendOrderItem[];
}

export interface SupplierOrdersQueryParams {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}

export interface UpdateOrderStatusPayload {
  id: string;
  status: 'PENDING' | 'CONFIRMED' | 'DELIVERED' | 'CANCELLED';
}

export interface CreateVenueOrderItem {
  productId?: string;
  name: string;
  category?: string;
  quantityDescription?: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateVenueOrderPayload {
  supplierId: string;
  items: CreateVenueOrderItem[];
  deliveryDate?: string;
  deliveryTime?: string;
  deliveryAddr?: string;
  deliveryNotes?: string;
}

/**
 * Adapter: Convert BackendOrder to SupplierOrder (used in /dashboard/supplier/orders)
 */
export function mapBackendOrderToSupplierOrder(o: BackendOrder): SupplierOrder {
  const created = new Date(o.createdAt);
  const now = new Date();
  const isLast24Hours = Math.abs(now.getTime() - created.getTime()) <= 24 * 60 * 60 * 1000;

  let status: SupplierOrderStatus = "Delivered";
  if (o.status === "CREDIT_REQUESTED" || o.status === "CREDIT_NOTE_CREATED" || (typeof o.status === "string" && o.status.includes("CREDIT"))) {
    status = "Credit Requested";
  } else if (o.status === "DELIVERED") {
    status = "Delivered";
  } else if (o.status === "PENDING" || o.status === "CONFIRMED") {
    status = isLast24Hours ? "Placed in the last 24hrs" : "Delivered";
  }

  const placedDate = created.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const placedTime = `${created.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })} on ${created.toLocaleDateString("en-GB")}`;

  const clientName = o.venue?.company?.companyName || o.venue?.fullName || "Venue Client";
  const clientAddress = [
    o.venue?.company?.address,
    o.venue?.company?.city,
    o.venue?.company?.postalCode,
  ].filter(Boolean).join(", ") || o.deliveryNotes || "London, UK";
  const clientPhone = o.venue?.company?.phone || "+44 20 7946 0991";

  const deliveryDate = o.deliveryDate
    ? new Date(o.deliveryDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    : placedDate;

  return {
    id: o.id,
    orderNumber: o.orderNumber,
    placedDate,
    placedTime,
    itemsCount: o.items?.length || 0,
    client: {
      name: clientName,
      address: clientAddress,
      phone: clientPhone,
      email: o.venue?.email,
    },
    delivery: {
      date: deliveryDate,
      time: "10:00am - 02:00pm",
      address: clientAddress,
      notes: o.deliveryNotes || "Standard loading bay entrance. Please call ahead.",
    },
    totalPrice: Number(o.total || 0),
    status,
    items: (o.items || []).map((item) => {
      const name = item.product?.name || item.productName || "Produce Item";
      const unit = item.product?.unit || "unit";
      return {
        id: item.id,
        name,
        category: item.product?.category?.label || "General",
        quantityDescription: `${item.quantity} x 1${unit}`,
        quantity: item.quantity,
        unitPrice: Number(item.unitPrice || 0),
        totalPrice: Number(item.totalPrice || item.quantity * item.unitPrice || 0),
      };
    }),
  };
}

/**
 * Adapter: Convert BackendOrder to DashboardOrder (used in /dashboard/supplier Overview)
 */
export function mapBackendOrderToDashboardOrder(o: BackendOrder): DashboardOrder {
  const created = new Date(o.createdAt);
  const formattedDate = created.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  let status: DashboardOrder['status'];
  if (o.status === 'DELIVERED') {
    status = 'delivery_done';
  } else if (o.status === 'CONFIRMED') {
    status = 'confirmed';
  } else if (o.status === 'CANCELLED') {
    status = 'cancelled';
  } else {
    status = 'awaiting_confirmation';
  }

  const venueName = o.venue?.company?.companyName || o.venue?.fullName || "Venue";

  return {
    id: o.orderNumber || o.id,
    date: formattedDate,
    itemsCount: o.items?.length || 0,
    supplierName: venueName,
    price: Number(o.total || 0),
    status,
  };
}

/**
 * Adapter: Convert BackendOrder to Venue Order (used in /dashboard/venue/orders)
 */
export function mapBackendOrderToVenueOrder(o: BackendOrder): Order {
  let status: OrderStatus = "Pending";
  if (o.status === "DELIVERED") status = "Delivered";
  else if (o.status === "CONFIRMED") status = "Confirmation_Needed";
  else if (o.status === "PAID") status = "Paid";
  else if (o.status === "ON_ACCOUNT") status = "On Account";

  const supplierName =
    o.supplier?.company?.tradingName ||
    o.supplier?.company?.companyName ||
    o.supplier?.fullName ||
    "Supplier";

  return {
    id: o.id,
    orderNumber: o.orderNumber,
    supplier: supplierName,
    createdAt: o.createdAt,
    items: o.items?.length || 0,
    total: Number(o.total || 0),
    currency: "GBP",
    status,
    raw: o,
  };
}