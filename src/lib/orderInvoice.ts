/**
 * orderInvoice.ts
 *
 * Builds an InvoiceMock from an OrderInvoiceRecord table row. Kept as a pure,
 * framework-free module so the invoice-building logic can be unit-tested and,
 * later, the mock lookups can be swapped for the API response without touching
 * the UI component.
 */

import type { OrderInvoiceRecord } from "../data/mockSupplierOrderInvoices";
import { MOCK_SUPPLIER_ORDERS } from "../data/mockSupplierOrders";
import type { InvoiceMock, InvoiceLineItem } from "../data/mockHelpSupport";
import { MOCK_INVOICE } from "../data/mockHelpSupport";

export const round2 = (n: number) => Math.round(n * 100) / 100;

/** Derive a display unit from a quantity description like "10 x 1kg" or "5 Pack". */
export const extractUnit = (description: string): string => {
  const after = description.match(/x\s*(.+)/i);
  if (after) return after[1].trim();
  return description.split(/\s+/).pop() ?? description;
};

/**
 * Build an InvoiceMock from a table row, keeping every number derived from
 * existing mock data (never hardcoded). Line items come from the linked order
 * (matched by order number) while the row amount stays the invoice total —
 * Subtotal/Delivery/VAT are reconciled against it so the PDF matches the row.
 * Swap the mock lookups for the API response once it is wired up.
 */
export const toInvoiceMock = (record: OrderInvoiceRecord): InvoiceMock => {
  const order = MOCK_SUPPLIER_ORDERS.find((o) => o.orderNumber === record.orderNumber);

  // Back-out the subtotal from the row amount using the shared delivery/VAT
  // defaults so Subtotal + Delivery + VAT equals the amount shown in the table.
  // MOCK_INVOICE is penny-denominated (delivery 600 → £6.00), so normalise to
  // pounds to match the order line items and the record amount. Delivery is
  // capped at the row amount so the total always reconciles, even for tiny rows.
  const delivery = Math.min(MOCK_INVOICE.delivery / 100, Math.max(0, record.amount));
  const vatRate = MOCK_INVOICE.vatRate;
  const subtotal = Math.max(0, (record.amount - delivery) / (1 + vatRate));

  let items: InvoiceLineItem[];
  // Scale against the sum of the order's actual line amounts so each line stays
  // proportional to its real value — order.totalPrice may be a rounded total
  // (e.g. order #1200 totals 145.50 while its lines sum to 122.35).
  const orderItemsTotal = order?.items.reduce((sum, i) => sum + i.totalPrice, 0) ?? 0;
  const orderTotal = orderItemsTotal > 0 ? orderItemsTotal : (order?.totalPrice ?? 0);

  if (order && order.items.length > 0 && orderTotal > 0) {
    // Proportionally scale the order's line items to the invoice subtotal
    const scale = subtotal / orderTotal;

    items = order.items.map((item) => ({
      product: item.name,
      category: item.category ?? "—",
      unit: extractUnit(item.quantityDescription),
      price: round2(item.unitPrice * scale),
      qty: item.quantity,
      amount: round2(item.totalPrice * scale),
    }));

    // Reconcile rounding drift so the item amounts sum to the displayed subtotal
    const target = round2(subtotal);
    const drift = round2(target - items.reduce((sum, i) => sum + i.amount, 0));
    if (drift !== 0 && items.length > 0) {
      const last = items[items.length - 1];
      items[items.length - 1] = { ...last, amount: round2(last.amount + drift) };
    }
  } else {
    // No linked order — fall back to a single line derived from the row amount
    items = [{ product: "Order items", category: "—", unit: "—", price: subtotal, qty: 1, amount: subtotal }];
  }

  return {
    invoiceNumber: record.invoiceNumber,
    orderNumber: record.orderNumber,
    date: record.invoiceDate,
    deliveryDate: record.deliveryDate,
    status: record.status,
    from: MOCK_INVOICE.from, // supplier information
    to: {
      name: record.venue.name,
      address1: record.venue.address,
      address2: "",
    },
    items,
    subtotal,
    delivery,
    vatRate,
    bankDetails: MOCK_INVOICE.bankDetails,
  };
};

/**
 * Build an InvoiceMock from a CreditRequest, for generating Approved Credit Note PDFs.
 */
export const toCreditNoteInvoiceMock = (request: {
  id: string;
  orderNumber: string;
  date: string;
  itemsCount: number;
  clientName: string;
  amount: string;
  status: string;
  disputeStatus?: string;
}): InvoiceMock => {
  const amountNumber = parseFloat(request.amount.replace(/[^0-9.]/g, "")) || 0;
  const creditNoteRef = `CN-${request.orderNumber.replace(/^#/, "")}`;

  const items: InvoiceLineItem[] = [
    {
      product: `No12349 CR — Credit Adjustment (${request.orderNumber})`,
      category: "Credit Note",
      unit: "Unit",
      price: -amountNumber,
      qty: 1,
      amount: -amountNumber,
      isCredit: true,
    },
  ];

  return {
    invoiceNumber: creditNoteRef,
    orderNumber: request.orderNumber,
    date: request.date,
    status: request.status === "Credit Note created" ? "Approved Credit Note" : request.status,
    from: MOCK_INVOICE.from,
    to: {
      name: request.clientName,
      address1: "Customer Venue",
      address2: "",
    },
    items,
    subtotal: amountNumber,
    delivery: 0,
    vatRate: 0,
    bankDetails: "22 Veg — Approved Credit Note Certificate",
  };
};

