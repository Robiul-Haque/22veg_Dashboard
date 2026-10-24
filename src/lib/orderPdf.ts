import type { Order } from "../types/order";
import type { SupplierOrder } from "../types/supplierOrder";
import type { InvoiceMock, InvoiceLineItem, StatementLineRow } from "../data/mockHelpSupport";
import type { InvoiceRecord } from "../types/invoice";
import { MOCK_INVOICE } from "../data/mockHelpSupport";
import { round2, extractUnit } from "./orderInvoice";
import { formatDate, getStatusLabel } from "../utils/orderHelpers";


export const toOrderInvoiceMock = (order: Order, isCreditNote?: boolean): InvoiceMock => {
  const raw = order.raw;
  const isCredit = Boolean(
    isCreditNote ||
    (order.status as string) === "Credit Note created" ||
    (order.status as string)?.toLowerCase().includes("credit") ||
    raw?.creditStatus
  );
  const invoiceNumber = isCredit ? `CN-${order.orderNumber.replace(/^#/, "")}` : `INV-${order.orderNumber.replace(/^#/, "")}`;
  const orderDate = formatDate(order.createdAt);
  const supplierName = order.supplier || raw?.supplier?.company?.companyName || "Supplier";

  const delivery = raw
    ? Number(raw.deliveryFee || 0)
    : (isCredit ? 0 : Math.min(MOCK_INVOICE.delivery > 50 ? MOCK_INVOICE.delivery / 100 : MOCK_INVOICE.delivery, Math.max(0, order.total)));
  const discount = Number(raw?.discount || 0);
  const vatRate = raw
    ? (raw.subtotal && raw.vat ? Number((Number(raw.vat) / Number(raw.subtotal)).toFixed(2)) : 0.2)
    : (isCredit ? 0 : MOCK_INVOICE.vatRate);
  const subtotal = raw?.subtotal !== undefined
    ? Number(raw.subtotal)
    : Math.max(0, (order.total - delivery) / (1 + vatRate) + discount);

  // Real items from backend order
  const rawItems = raw?.items || [];
  const items: InvoiceLineItem[] = rawItems.length > 0
    ? rawItems.map((it: any) => ({
        product: isCredit ? `${it.name || it.product?.name || "Item"} (Credit adjustment)` : (it.name || it.product?.name || "Produce Item"),
        unit: it.quantityDescription || it.product?.unit || "Unit",
        price: Number(it.unitPrice || 0),
        qty: Number(it.quantity || 1),
        amount: Number(it.totalPrice || Number(it.unitPrice || 0) * Number(it.quantity || 1)),
        isCredit,
        date: orderDate,
      }))
    : [{
        product: isCredit ? "Order Items (Credit adjustment)" : "Order Items",
        unit: "Order",
        price: subtotal,
        qty: 1,
        amount: subtotal,
        isCredit,
        date: orderDate,
      }];

  const venueName = raw?.venue?.company?.companyName || raw?.venue?.fullName || "Venue";
  const venueAddr1 = raw?.deliveryAddr || raw?.venue?.company?.address || "Main Kitchen";
  const venueAddr2 = raw?.venue?.company?.city || "London, UK";

  const supplierAddr1 = raw?.supplier?.company?.address || "Wholesale Market";
  const supplierAddr2 = raw?.supplier?.company?.city || "London, UK";

  return {
    invoiceNumber,
    orderNumber: order.orderNumber,
    date: orderDate,
    deliveryDate: raw?.deliveryDate ? formatDate(raw.deliveryDate) : orderDate,
    status: isCredit ? "Approved Credit Note" : getStatusLabel(order.status),
    isCreditNote: isCredit,
    documentTitle: isCredit ? "CREDIT NOTE" : "INVOICE",
    from: {
      company: supplierName,
      address1: supplierAddr1,
      address2: supplierAddr2,
    },
    to: {
      name: venueName,
      address1: venueAddr1,
      address2: venueAddr2,
    },
    items,
    subtotal,
    delivery,
    discount,
    vatRate,
    bankDetails: `${supplierName} Ltd Bank Account 1234 5678 Sort Code 20 20 20`,
  };
};

export const toVenueInvoiceRecordMock = (record: { invoiceId: string; invoiceNumber: string; orderNumber: string; refInvoice?: string; type: string; date: string; amount: string; venueName?: string; }): InvoiceMock => {
  const numericAmount = Math.abs(parseFloat(record.amount.replace(/[^0-9.]/g, "")) || 0);
  const isCredit = record.type === "Credit Notes" || record.type === "Credit Account" || record.amount.includes("-");
  const isSubscription = record.type === "Subscription";
  const isCommission = record.type === "Commission";
  const delivery = 0;
  const vatRate = isCredit ? 0 : MOCK_INVOICE.vatRate;
  const subtotal = Math.max(0, numericAmount / (1 + vatRate));

  let productTitle: string;
  if (isSubscription) {
    productTitle = "Monthly Subscription Plan";
  } else if (isCommission) {
    productTitle = "Commission";
  } else if (isCredit) {
    productTitle = record.type === "Credit Notes" ? "Credit Note adjustment" : "Credit Account adjustment";
  } else {
    productTitle = `${record.type} Fee`;
  }

  const hasRef = Boolean(!isSubscription && (isCommission || record.refInvoice));

  const items: InvoiceLineItem[] = [
    {
      product: productTitle,
      ...(hasRef ? { refInvoice: record.refInvoice || "1235" } : {}),
      amount: round2(subtotal),
      isCredit,
      date: record.date,
    },
  ];

  const supplierCompany = "22 Veg Platform Ltd";

  return {
    invoiceNumber: isCredit ? `CN-${(record.invoiceNumber || record.invoiceId).replace(/[^0-9]/g, "")}` : (record.invoiceNumber || record.invoiceId),
    orderNumber: record.orderNumber,
    date: record.date,
    deliveryDate: record.date,
    status: isCredit ? "Approved Credit Note" : `${record.type} Invoice`,
    isCreditNote: isCredit,
    is22VegInvoice: true,
    isSubscription,
    hasRefInvoice: hasRef,
    documentTitle: isCredit ? "CREDIT NOTE" : `${record.type.toUpperCase()} INVOICE`,
    from: {
      company: supplierCompany,
      address1: "10 Green Way, London",
      address2: "EC1A 1BB",
    },
    to: {
      name: record.venueName || "Alice Chef",
      address1: "92-96 De Beauvoire Road",
      address2: "London N1 4EN",
    },
    items,
    subtotal: round2(subtotal),
    delivery,
    discount: 0,
    vatRate,
    bankDetails: `${supplierCompany} Ltd Bank Account 1234 5678 Sort Code 20 20 20`,
  };
};

export const toStatementInvoiceMock = (record: {
  id: number | string;
  supplierName?: string;
  venueName?: string;
  statementMonth?: string;
  totalInvoices?: string;
  monthlySpent?: string | number;
  creditNotes?: number;
}): InvoiceMock => {
  const supplierName = record.supplierName || "T&J Wholesale";
  const numericSpent = typeof record.monthlySpent === "number" ? record.monthlySpent : (parseFloat(String(record.monthlySpent || "0").replace(/[^0-9.]/g, "")) || 0);
  const invNumber = `STMT-${(record.statementMonth || "JANUARY-2026").replace(/\s+/g, "-").toUpperCase()}-${record.id || 1}`;
  const getMonthDateRange = (monthStr?: string) => {
    if (!monthStr) return "01/01/2026 - 31/01/2026";
    const parts = monthStr.split(" ");
    if (parts.length === 2) {
      const month = parts[0];
      const year = parts[1];
      const monthMap: Record<string, string> = {
        January: "01", February: "02", March: "03", April: "04",
        May: "05", June: "06", July: "07", August: "08",
        September: "09", October: "10", November: "11", December: "12"
      };
      const mm = monthMap[month] || "01";
      const daysInMonth = new Date(parseInt(year, 10), parseInt(mm, 10), 0).getDate();
      return `01/${mm}/${year} - ${daysInMonth}/${mm}/${year}`;
    }
    return "01/01/2026 - 31/01/2026";
  };

  const dateRange = getMonthDateRange(record.statementMonth);
  const mm = dateRange.split("/")[1] || "01";
  const yy = dateRange.split("/")[2]?.slice(0, 4) || "2026";

  const rows: StatementLineRow[] = [
    { date: `02/${mm}/${yy}`, invoiceNo: "No12345", purchaseOrder: "PO - 56321", total: 125.00 },
    { date: `03/${mm}/${yy}`, invoiceNo: "No12346", purchaseOrder: "PO - 56322", total: 150.00 },
    { date: `04/${mm}/${yy}`, invoiceNo: "No12347", purchaseOrder: "PO - 56323", total: 175.00 },
    { date: `05/${mm}/${yy}`, invoiceNo: "No12348", purchaseOrder: "PO - 56324", total: 125.00 },
    { date: `05/${mm}/${yy}`, invoiceNo: "No12349 CR", purchaseOrder: "PO - 56324", total: -25.00, isCredit: true },
  ];

  return {
    invoiceNumber: invNumber,
    orderNumber: record.statementMonth || "January 2026",
    date: dateRange,
    deliveryDate: record.statementMonth || "January 2026",
    status: "Monthly Statement",
    isStatement: true,
    statementData: {
      dateRange,
      rows,
      contactEmail: `accounts@${supplierName.toLowerCase().replace(/[^a-z0-9]/g, "") || "supplier"}.co.uk`,
      contactPhone: "020 7123 4567",
    },
    from: {
      company: supplierName,
      address1: "Unit 8",
      address2: "New Covent Garden",
    },
    to: {
      name: record.venueName || (record as any).venue?.company?.tradingName || (record as any).venue?.company?.companyName || (record as any).venue?.fullName || "Venue Customer",
      address1: (record as any).venue?.company?.tradingAddress || (record as any).venue?.company?.address || "92-96 De Beauvoire Road",
      address2: (record as any).venue?.company?.city || "London N1 4EN",
    },
    items: [],
    subtotal: numericSpent,
    delivery: 0,
    discount: 0,
    vatRate: 0,
    bankDetails: `${supplierName} Ltd Bank Account 1234 5678 Sort Code 20 20 20`,
  };
};

export const toSupplierOrderInvoiceMock = (order: SupplierOrder): InvoiceMock => {
  const invoiceNumber = `INV-${order.orderNumber.replace(/^#/, "")}`;
  const delivery = Math.min(6, Math.max(0, order.totalPrice));
  const vatRate = 0.2;
  const subtotal = Math.max(0, (order.totalPrice - delivery) / (1 + vatRate));

  const items: InvoiceLineItem[] =
    order.items && order.items.length > 0
      ? order.items.map((item) => ({
        product: item.name,
        unit: extractUnit(item.quantityDescription || ""),
        price: item.unitPrice,
        qty: item.quantity,
        amount: item.totalPrice,
      }))
      : [
        {
          product: "Cherry Tomatoes",
          unit: "kg",
          price: round2(subtotal * 0.6),
          qty: 1,
          amount: round2(subtotal * 0.6),
        },
        {
          product: "Potatoes (Maris Piper)",
          unit: "10kg",
          price: round2(subtotal * 0.4),
          qty: 1,
          amount: round2(subtotal * 0.4),
        },
      ];

  return {
    invoiceNumber,
    orderNumber: order.orderNumber,
    date: order.placedDate,
    deliveryDate: order.placedDate,
    status: order.status,
    from: {
      company: "Veneta Wholesale Supplier",
      address1: "12 Industrial Estate, London",
      address2: "E1 6LY",
    },
    to: {
      name: order.client.name,
      address1: order.client.address,
      address2: "",
    },
    items,
    subtotal: round2(subtotal),
    delivery,
    discount: 0,
    vatRate,
    bankDetails: "Veneta Wholesale Supplier Ltd Bank Account 1234 5678 Sort Code 20 20 20",
  };
};

/**
 * Build an InvoiceMock from a Supplier 22Veg InvoiceRecord (Subscription or Commission invoice).
 */
export const toSupplier22VegInvoiceMock = (
  record: InvoiceRecord | { invoiceId?: string; invoiceNumber?: string; orderNumber?: string; refInvoice?: string; type: string; date: string; amount: string }
): InvoiceMock => {
  const numericAmount = Math.abs(parseFloat(record.amount.replace(/[^0-9.]/g, "")) || 0);
  const isCredit = record.type === "Credit Notes" || record.type === "Credit Account" || record.amount.includes("-");
  const isSubscription = record.type === "Subscription";
  const isCommission = record.type === "Commission";
  const delivery = 0;
  const vatRate = isCredit ? 0 : MOCK_INVOICE.vatRate; // 0.1 (10%)
  const subtotal = Math.max(0, numericAmount / (1 + vatRate));

  let productTitle: string;
  if (isSubscription) {
    productTitle = "Monthly Subscription Plan";
  } else if (isCommission) {
    productTitle = "Commission";
  } else if (isCredit) {
    productTitle = record.type === "Credit Notes" ? "Credit Note adjustment" : "Credit Account adjustment";
  } else {
    productTitle = `${record.type} Fee`;
  }

  const hasRef = Boolean(!isSubscription && (isCommission || ("refInvoice" in record && record.refInvoice)));

  const items: InvoiceLineItem[] = [
    {
      product: productTitle,
      ...(hasRef ? { refInvoice: ("refInvoice" in record && record.refInvoice) ? record.refInvoice : "1235" } : {}),
      amount: round2(subtotal),
      isCredit,
      date: record.date,
    },
  ];

  const supplierCompany = "22 Veg Platform Ltd";

  return {
    invoiceNumber: isCredit ? `CN-${(record.invoiceNumber || record.invoiceId || "").replace(/[^0-9]/g, "")}` : (record.invoiceNumber || record.invoiceId || "INV-000000"),
    orderNumber: record.orderNumber || "",
    date: record.date,
    deliveryDate: record.date,
    status: isCredit ? "Approved Credit Note" : `${record.type} Invoice`,
    isCreditNote: isCredit,
    is22VegInvoice: true,
    isSubscription,
    hasRefInvoice: hasRef,
    documentTitle: isCredit ? "CREDIT NOTE" : `${record.type.toUpperCase()} INVOICE`,
    from: {
      company: supplierCompany,
      address1: "10 Green Way, London",
      address2: "EC1A 1BB",
    },
    to: {
      name: "T&J Wholesale",
      address1: "Unit 8",
      address2: "New Covent Garden, London SW2",
    },
    items,
    subtotal: round2(subtotal),
    delivery,
    discount: 0,
    vatRate,
    bankDetails: `${supplierCompany} Bank Account 9876 5432 Sort Code 20 00 00`,
  };
};