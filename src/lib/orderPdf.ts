import type { Order } from "../types/order";
import type { SupplierOrder } from "../types/supplierOrder";
import type { InvoiceMock, InvoiceLineItem, StatementLineRow } from "../data/mockHelpSupport";
import type { InvoiceRecord } from "../data/mockInvoices";
import { MOCK_INVOICE } from "../data/mockHelpSupport";
import { round2, extractUnit } from "./orderInvoice";
import { formatDate, getStatusLabel } from "../utils/orderHelpers";

export const toOrderInvoiceMock = (order: Order): InvoiceMock => {
  const invoiceNumber = `INV-${order.orderNumber.replace(/^#/, "")}`;
  const orderDate = formatDate(order.createdAt);

  const delivery = Math.min(MOCK_INVOICE.delivery > 50 ? MOCK_INVOICE.delivery / 100 : MOCK_INVOICE.delivery, Math.max(0, order.total));
  const discount = 0;
  const vatRate = MOCK_INVOICE.vatRate;
  const subtotal = Math.max(0, (order.total - delivery) / (1 + vatRate) + discount);

  let items: InvoiceLineItem[];
  if (order.status === "Confirmation_Needed" || order.status === "Pending") {
    items = [
      { product: "Organic Produce Selection", category: "Vegetables", unit: "kg", price: round2(subtotal + 25), qty: 1, amount: round2(subtotal + 25), date: orderDate },
      { product: "No12349 CR — Damaged Item Return", category: "PO - 56324", unit: "unit", price: -25.00, qty: 1, amount: -25.00, isCredit: true, date: orderDate },
    ];
  } else if (order.items > 0 && subtotal > 0) {
    const qty = order.items;
    const price = round2(subtotal / qty);
    let amount = round2(price * qty);
    const drift = round2(subtotal - amount);
    if (drift !== 0) amount = round2(amount + drift);
    items = [{ product: "Organic Produce Selection", category: "Vegetables", unit: "kg", price, qty, amount, date: orderDate }];
  } else {
    items = [{ product: "Order items", category: "General", unit: "unit", price: subtotal, qty: 1, amount: subtotal, date: orderDate }];
  }

  return {
    invoiceNumber,
    orderNumber: order.orderNumber,
    date: orderDate,
    deliveryDate: orderDate,
    status: getStatusLabel(order.status),
    from: { ...MOCK_INVOICE.from, company: order.supplier },
    to: { ...MOCK_INVOICE.to },
    items,
    subtotal,
    delivery,
    discount,
    vatRate,
    bankDetails: MOCK_INVOICE.bankDetails,
  };
};

export const toVenueInvoiceRecordMock = (record: { invoiceId: string; invoiceNumber: string; orderNumber: string; type: string; date: string; amount: string; }): InvoiceMock => {
  const numericAmount = parseFloat(record.amount.replace(/[^0-9.]/g, "")) || 0;
  const isCredit = record.type === "Credit Notes" || record.type === "Credit Account" || record.amount.includes("-");
  const delivery = 0;
  const vatRate = MOCK_INVOICE.vatRate;
  const subtotal = Math.max(0, numericAmount / (1 + vatRate));

  const items: InvoiceLineItem[] = [
    {
      product: isCredit ? `No12349 CR — Credit Return Adjustment (${record.orderNumber})` : `${record.type} Fee — 22 Veg Platform`,
      category: record.type,
      unit: isCredit ? "Unit" : "Month",
      price: isCredit ? -round2(subtotal) : round2(subtotal),
      qty: 1,
      amount: isCredit ? -round2(subtotal) : round2(subtotal),
      isCredit,
      date: record.date,
    },
  ];

  return {
    invoiceNumber: record.invoiceNumber || record.invoiceId,
    orderNumber: record.orderNumber,
    date: record.date,
    deliveryDate: record.date,
    status: `${record.type} Invoice`,
    from: {
      company: "22 Veg Platform Ltd",
      address1: "10 Green Way, London",
      address2: "EC1A 1BB",
    },
    to: {
      name: MOCK_INVOICE.to.name || "Customer Venue",
      address1: MOCK_INVOICE.to.address1 || "Main Venue Street",
      address2: "",
    },
    items,
    subtotal: isCredit ? -round2(subtotal) : round2(subtotal),
    delivery,
    discount: 0,
    vatRate,
    bankDetails: MOCK_INVOICE.bankDetails,
  };
};

export const toStatementInvoiceMock = (record: {id: number;supplierName?: string;statementMonth?: string;totalInvoices?: string;monthlySpent?: string;creditNotes?: number;}): InvoiceMock => {
  const numericSpent = parseFloat((record.monthlySpent || "0").replace(/[^0-9.]/g, "")) || 0;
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
      contactEmail: "accounts@t&j.co.uk",
      contactPhone: "020 7123 4567",
    },
    from: {
      company: record.supplierName || "T&J Wholesale",
      address1: "Unit 8",
      address2: "New Covent Garden",
    },
    to: {
      name: "Alice Chef",
      address1: "92-96 De Beauvoire Road",
      address2: "London N1 4EN",
    },
    items: [],
    subtotal: numericSpent,
    delivery: 0,
    discount: 0,
    vatRate: 0,
    bankDetails: `${record.supplierName || "T&J Wholesale"} Ltd Bank Account 1234 5678 Sort Code 20 20 20`,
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
        category: item.category ?? "General",
        unit: extractUnit(item.quantityDescription || ""),
        price: item.unitPrice,
        qty: item.quantity,
        amount: item.totalPrice,
      }))
      : [
        {
          product: "Order items",
          category: "—",
          unit: "—",
          price: round2(subtotal),
          qty: 1,
          amount: round2(subtotal),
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
    bankDetails: MOCK_INVOICE.bankDetails,
  };
};

/**
 * Build an InvoiceMock from a Supplier 22Veg InvoiceRecord (Subscription or Commission invoice).
 */
export const toSupplier22VegInvoiceMock = (
  record: InvoiceRecord | { invoiceId?: string; invoiceNumber?: string; orderNumber?: string; type: string; date: string; amount: string }
): InvoiceMock => {
  const numericAmount = Math.abs(parseFloat(record.amount.replace(/[^0-9.]/g, "")) || 0);
  const isCredit = record.type === "Credit Notes" || record.type === "Credit Account" || record.amount.includes("-");
  const delivery = 0;
  const vatRate = MOCK_INVOICE.vatRate; // 0.1 (10%)
  const subtotal = Math.max(0, numericAmount / (1 + vatRate));

  let productTitle: string;
  if (record.type === "Subscription") {
    productTitle = "Supplier Subscription Plan — 22 Veg Platform";
  } else if (record.type === "Commission") {
    productTitle = "Commission Fee — 22 Veg Platform";
  } else if (isCredit) {
    productTitle = `Credit Return Adjustment (${record.orderNumber || record.invoiceId || ""})`;
  } else {
    productTitle = `${record.type} Fee — 22 Veg Platform`;
  }

  const items: InvoiceLineItem[] = [
    {
      product: productTitle,
      category: record.type,
      unit: record.type === "Subscription" ? "Month" : isCredit ? "Unit" : "Fee",
      price: isCredit ? -round2(subtotal) : round2(subtotal),
      qty: 1,
      amount: isCredit ? -round2(subtotal) : round2(subtotal),
      isCredit,
      date: record.date,
    },
  ];

  return {
    invoiceNumber: record.invoiceNumber || record.invoiceId || "INV-000000",
    orderNumber: record.orderNumber || "",
    date: record.date,
    deliveryDate: record.date,
    status: `${record.type} Invoice`,
    from: {
      company: "22 Veg Platform Ltd",
      address1: "10 Green Way, London",
      address2: "EC1A 1BB",
    },
    to: {
      name: "Veneta Wholesale Supplier",
      address1: "12 Industrial Estate, London",
      address2: "E1 6LY",
    },
    items,
    subtotal: isCredit ? -round2(subtotal) : round2(subtotal),
    delivery,
    discount: 0,
    vatRate,
    bankDetails: "22 Veg Platform Ltd Bank Account 9876 5432 Sort Code 20 00 00",
  };
};