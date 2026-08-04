import { describe, expect, it } from "vitest";
import { toOrderInvoiceMock } from "./orderPdf";
import { round2 } from "./orderInvoice";
import { mockOrders } from "../data/mockOrders";
import type { Order } from "../types/order";
import type { InvoiceMock } from "../data/mockHelpSupport";
import { MOCK_INVOICE } from "../data/mockHelpSupport";

/**
 * Mirrors the display math shared by Invoice.tsx and generateInvoicePDF.ts:
 * total = (subtotal - discount) + delivery + round2((subtotal - discount) * vatRate),
 * rendered to 2dp. Keep in lockstep if either production file changes.
 */
const computeDisplayTotal = (invoice: InvoiceMock): number => {
  const net = invoice.subtotal - (invoice.discount ?? 0);
  const vat = Math.round(net * invoice.vatRate * 100) / 100;
  return net + invoice.delivery + vat;
};

const to2dp = (n: number) => Number(n.toFixed(2));

const venueOrders = mockOrders as Order[];

describe("toOrderInvoiceMock — totals reconcile to the row total", () => {
  it.each(venueOrders.map((order) => [order.orderNumber, order] as const))(
    "%s — Subtotal − Discount + Delivery + VAT matches the table total (£%s)",
    (_label, order) => {
      const invoice = toOrderInvoiceMock(order);
      expect(to2dp(computeDisplayTotal(invoice))).toBe(to2dp(order.total));
    }
  );
});

describe("toOrderInvoiceMock — row fields are mapped onto the invoice", () => {
  it("maps order number, date and status", () => {
    const order = venueOrders[0];
    const invoice = toOrderInvoiceMock(order);

    expect(invoice.invoiceNumber).toBe(`INV-${order.orderNumber.replace(/^#/, "")}`);
    expect(invoice.orderNumber).toBe(order.orderNumber);
    expect(invoice.date).toBeTruthy();
    expect(invoice.deliveryDate).toBeTruthy();
    expect(invoice.status).toBeTruthy();
  });

  it("maps the supplier as the sender", () => {
    const order = venueOrders[0];
    const invoice = toOrderInvoiceMock(order);

    expect(invoice.from.company).toBe(order.supplier);
    // Address lines fall back to the shared invoice mock defaults
    expect(invoice.from.address1).toBe(MOCK_INVOICE.from.address1);
  });

  it("keeps venue (billing) information and bank details from the shared mock", () => {
    const invoice = toOrderInvoiceMock(venueOrders[0]);

    expect(invoice.to).toEqual(MOCK_INVOICE.to);
    expect(invoice.bankDetails).toBe(MOCK_INVOICE.bankDetails);
  });

  it("defaults the discount to 0 until the API supplies a value", () => {
    const invoice = toOrderInvoiceMock(venueOrders[0]);

    expect(invoice.discount).toBe(0);
  });
});

describe("toOrderInvoiceMock — line items", () => {
  it("derives a single line from the row item count and reconciles the subtotal", () => {
    for (const order of venueOrders) {
      const invoice = toOrderInvoiceMock(order);

      expect(invoice.items).toHaveLength(1);
      expect(invoice.items[0].product).toBe("Order items");
      expect(invoice.items[0].qty).toBe(order.items);
      expect(invoice.items[0].amount).toBe(round2(invoice.subtotal));
    }
  });

  it("keeps unit price × qty consistent with the line amount", () => {
    for (const order of venueOrders) {
      const invoice = toOrderInvoiceMock(order);
      const item = invoice.items[0];

      // Tolerance allows for the rounded unit price
      const tolerance = Math.max(item.amount * 0.02, 0.01);
      expect(Math.abs(item.price * item.qty - item.amount)).toBeLessThanOrEqual(tolerance);
    }
  });
});
