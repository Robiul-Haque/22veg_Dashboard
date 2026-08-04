import { describe, expect, it } from "vitest";
import { extractUnit, round2, toInvoiceMock } from "./orderInvoice";
import { MOCK_ORDER_INVOICES } from "../data/mockSupplierOrderInvoices";
import type { OrderInvoiceRecord } from "../data/mockSupplierOrderInvoices";
import { MOCK_SUPPLIER_ORDERS } from "../data/mockSupplierOrders";
import type { InvoiceMock } from "../data/mockHelpSupport";
import { MOCK_INVOICE } from "../data/mockHelpSupport";

/**
 * Mirrors the display math shared by Invoice.tsx and generateInvoicePDF.ts:
 * total = subtotal + delivery + round2(subtotal * vatRate), rendered to 2dp.
 * Keep in lockstep if either production file changes its rounding.
 */
const computeDisplayTotal = (invoice: InvoiceMock): number => {
  const vat = Math.round(invoice.subtotal * invoice.vatRate * 100) / 100;
  return invoice.subtotal + invoice.delivery + vat;
};

const to2dp = (n: number) => Number(n.toFixed(2));

describe("toInvoiceMock — totals reconcile to the row amount", () => {
  it.each(MOCK_ORDER_INVOICES)(
    "$invoiceNumber — Subtotal + Delivery + VAT matches the table amount (£$amount)",
    (record) => {
      const invoice = toInvoiceMock(record);
      expect(to2dp(computeDisplayTotal(invoice))).toBe(to2dp(record.amount));
    }
  );
});

describe("toInvoiceMock — row fields are mapped onto the invoice", () => {
  it.each(MOCK_ORDER_INVOICES)("$invoiceNumber", (record) => {
    const invoice = toInvoiceMock(record);

    expect(invoice.invoiceNumber).toBe(record.invoiceNumber);
    expect(invoice.orderNumber).toBe(record.orderNumber);
    expect(invoice.date).toBe(record.invoiceDate);
    expect(invoice.deliveryDate).toBe(record.deliveryDate);
    expect(invoice.status).toBe(record.status);

    // Venue information
    expect(invoice.to.name).toBe(record.venue.name);
    expect(invoice.to.address1).toBe(record.venue.address);

    // Supplier information + defaults from the shared invoice mock
    expect(invoice.from).toEqual(MOCK_INVOICE.from);
    expect(invoice.bankDetails).toBe(MOCK_INVOICE.bankDetails);
  });

  it("normalises the shared penny-denominated delivery default to pounds", () => {
    const invoice = toInvoiceMock(MOCK_ORDER_INVOICES[0]);
    expect(invoice.delivery).toBe(MOCK_INVOICE.delivery / 100); // 600 → £6.00
    expect(invoice.vatRate).toBe(MOCK_INVOICE.vatRate);
  });
});

describe("toInvoiceMock — line items", () => {
  it("derives line items from the linked supplier order (matched by order number)", () => {
    const record = MOCK_ORDER_INVOICES[0];
    const order = MOCK_SUPPLIER_ORDERS.find((o) => o.orderNumber === record.orderNumber);
    expect(order).toBeDefined();

    const invoice = toInvoiceMock(record);
    expect(invoice.items).toHaveLength(order!.items.length);
    expect(invoice.items.map((i) => i.product)).toEqual(order!.items.map((i) => i.name));
    expect(invoice.items.map((i) => i.qty)).toEqual(order!.items.map((i) => i.quantity));
  });

  it("keeps the linked order's units via the quantity description", () => {
    const record = MOCK_ORDER_INVOICES[0];
    const order = MOCK_SUPPLIER_ORDERS.find((o) => o.orderNumber === record.orderNumber)!;

    const invoice = toInvoiceMock(record);
    expect(invoice.items.map((i) => i.unit)).toEqual(
      order.items.map((i) => extractUnit(i.quantityDescription))
    );
  });

  it("reconciles item amounts to the displayed subtotal", () => {
    for (const record of MOCK_ORDER_INVOICES) {
      const invoice = toInvoiceMock(record);
      const sum = invoice.items.reduce((total, i) => total + i.amount, 0);
      expect(round2(sum)).toBe(round2(invoice.subtotal));
    }
  });

  it("falls back to a single derived line when no order is linked", () => {
    const record: OrderInvoiceRecord = {
      id: "edge-1",
      invoiceNumber: "INV-EDGE-001",
      orderNumber: "#NOPE",
      venue: { name: "Edge Venue", address: "1 Edge Road" },
      deliveryDate: "01 Jan, 2026",
      invoiceDate: "02 Jan, 2026",
      amount: 25,
      status: "OnAccount",
    };

    const invoice = toInvoiceMock(record);
    expect(invoice.items).toHaveLength(1);
    expect(invoice.items[0].product).toBe("Order items");
    expect(invoice.items[0].category).toBe("—");
    expect(invoice.items[0].qty).toBe(1);
    expect(invoice.items[0].amount).toBe(invoice.subtotal);
    expect(invoice.to.address2).toBe(""); // venue has a single address line
    expect(to2dp(computeDisplayTotal(invoice))).toBe(25);
  });

  it("still reconciles the total when the amount is below the delivery default", () => {
    const record: OrderInvoiceRecord = {
      id: "edge-2",
      invoiceNumber: "INV-EDGE-002",
      orderNumber: "#TINY",
      venue: { name: "Tiny Venue", address: "2 Tiny Road" },
      deliveryDate: "01 Jan, 2026",
      invoiceDate: "02 Jan, 2026",
      amount: 2,
      status: "OnAccount",
    };

    const invoice = toInvoiceMock(record);
    expect(invoice.delivery).toBe(2); // delivery capped at the row amount
    expect(invoice.subtotal).toBe(0);
    expect(to2dp(computeDisplayTotal(invoice))).toBe(2);
  });

  it("keeps per-line unit price × qty consistent with the line amount", () => {
    for (const record of MOCK_ORDER_INVOICES) {
      const invoice = toInvoiceMock(record);
      for (const item of invoice.items) {
        // Tolerance allows for the mock orders' pre-rounded totalPrice values
        const tolerance = Math.max(item.amount * 0.02, 0.01);
        expect(Math.abs(item.price * item.qty - item.amount)).toBeLessThanOrEqual(tolerance);
      }
    }
  });
});

describe("extractUnit", () => {
  it.each([
    ["10 x 1kg", "1kg"],
    ["12 x 1kg", "1kg"],
    ["3 x 1.5kg", "1.5kg"],
    ["5 Pack", "Pack"],
    ["5 Units", "Units"],
    ["1 Box", "Box"],
  ])('extractUnit("%s") → "%s"', (description, expected) => {
    expect(extractUnit(description)).toBe(expected);
  });
});

describe("round2", () => {
  it.each([
    [1.234, 1.23],
    [1.236, 1.24],
    [42.1, 42.1],
    [0, 0],
  ])("round2(%s) → %s", (input, expected) => {
    expect(round2(input)).toBe(expected);
  });
});
