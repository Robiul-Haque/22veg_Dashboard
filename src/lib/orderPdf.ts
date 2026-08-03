/**
 * orderPdf.ts
 *
 * Builds an InvoiceMock (consumed by generateInvoicePDF / InvoicePreviewModal)
 * from a venue dashboard Order table row. Kept as a pure, framework-free module
 * so the invoice-building logic can be unit-tested and, later, the mock
 * lookups can be swapped for the API response without touching the UI.
 *
 * The venue order row only exposes a subset of order information (order
 * number, supplier, date, item count, total, status). Everything the shared
 * invoice layout does not know about falls back to the shared MOCK_INVOICE
 * defaults — the same strategy orderInvoice.ts uses on the supplier side.
 */

import type { Order } from "../types/order";
import type { InvoiceMock, InvoiceLineItem } from "../data/mockHelpSupport";
import { MOCK_INVOICE } from "../data/mockHelpSupport";
import { round2 } from "./orderInvoice";
import { formatDate, getStatusLabel } from "../utils/orderHelpers";

/**
 * Build an InvoiceMock from an order row, keeping every number derived from
 * existing mock data (never hardcoded). Subtotal/Delivery/VAT are reconciled
 * against the row total so the PDF Total matches the amount shown in the
 * table. Swap the mock lookups for the API response once it is wired up.
 */
export const toOrderInvoiceMock = (order: Order): InvoiceMock => {
  // Derive an invoice number from the order number, e.g. #72648252 → INV-72648252
  const invoiceNumber = `INV-${order.orderNumber.replace(/^#/, "")}`;
  const orderDate = formatDate(order.createdAt);

  // Back-out the subtotal from the row total using the shared delivery/VAT
  // defaults so Subtotal + Delivery + VAT equals the total shown in the table.
  // MOCK_INVOICE is penny-denominated (delivery 600 → £6.00), so normalise to
  // pounds. Delivery is capped at the row total so it always reconciles. A
  // discount is not present in the mock rows — default to 0 until the API
  // supplies a real value.
  const delivery = Math.min(MOCK_INVOICE.delivery / 100, Math.max(0, order.total));
  const discount = 0;
  const vatRate = MOCK_INVOICE.vatRate;
  const subtotal = Math.max(0, (order.total - delivery) / (1 + vatRate) + discount);

  // The row only carries an item count, so derive a single line from it and
  // keep price × qty reconciled with the subtotal (same fallback style as
  // orderInvoice.ts when no linked order exists).
  let items: InvoiceLineItem[];
  if (order.items > 0 && subtotal > 0) {
    const qty = order.items;
    const price = round2(subtotal / qty);
    let amount = round2(price * qty);
    // Reconcile rounding drift so the line amount equals the displayed subtotal
    const drift = round2(subtotal - amount);
    if (drift !== 0) amount = round2(amount + drift);
    items = [{ product: "Order items", category: "—", unit: "—", price, qty, amount }];
  } else {
    items = [{ product: "Order items", category: "—", unit: "—", price: subtotal, qty: 1, amount: subtotal }];
  }

  return {
    invoiceNumber,
    orderNumber: order.orderNumber,
    date: orderDate,
    // Derived from the order date until the API provides a separate delivery date
    deliveryDate: orderDate,
    status: getStatusLabel(order.status),
    from: { ...MOCK_INVOICE.from, company: order.supplier },
    to: { ...MOCK_INVOICE.to },
    items,
    // Kept unrounded (like orderInvoice.ts) so Subtotal + Delivery + VAT
    // rounds back to the exact row total shown in the table.
    subtotal,
    delivery,
    discount,
    vatRate,
    bankDetails: MOCK_INVOICE.bankDetails,
  };
};
