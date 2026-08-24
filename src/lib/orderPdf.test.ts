import { describe, expect, it } from "vitest";
import { toOrderInvoiceMock, toSupplier22VegInvoiceMock } from "./orderPdf";
import { mockOrders } from "../data/mockOrders";
import type { Order } from "../types/order";
import type { InvoiceMock } from "../data/mockHelpSupport";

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

  it("maps the supplier as the sender and matches bank details", () => {
    const order = venueOrders[0];
    const invoice = toOrderInvoiceMock(order);

    expect(invoice.from.company).toBe(order.supplier);
    expect(invoice.bankDetails).toBe(`${order.supplier} Ltd Bank Account 1234 5678 Sort Code 20 20 20`);
  });

  it("defaults the discount to 0 until the API supplies a value", () => {
    const invoice = toOrderInvoiceMock(venueOrders[0]);

    expect(invoice.discount).toBe(0);
  });
});

describe("toOrderInvoiceMock — line items", () => {
  it("generates produce items summing to the subtotal", () => {
    for (const order of venueOrders) {
      const invoice = toOrderInvoiceMock(order);

      expect(invoice.items.length).toBeGreaterThanOrEqual(1);
      const itemsSum = invoice.items.reduce((sum, item) => sum + item.amount, 0);
      expect(Math.abs(itemsSum - invoice.subtotal)).toBeLessThanOrEqual(0.05);
    }
  });
});

describe("toSupplier22VegInvoiceMock — Supplier 22Veg Subscription & Commission invoices", () => {
  it("builds a Subscription invoice correctly without venue order product list", () => {
    const record = {
      id: 1,
      invoiceId: "#72648252",
      invoiceNumber: "INV-2025-001",
      orderNumber: "ORD-72648252",
      type: "Subscription",
      date: "05 Feb, 2025",
      amount: "£22.00",
    };

    const invoice = toSupplier22VegInvoiceMock(record);

    expect(invoice.invoiceNumber).toBe("INV-2025-001");
    expect(invoice.from.company).toBe("22 Veg Platform Ltd");
    expect(invoice.to.name).toBe("T&J Wholesale");
    expect(invoice.delivery).toBe(0);
    expect(invoice.is22VegInvoice).toBe(true);
    expect(invoice.isSubscription).toBe(true);
    expect(invoice.hasRefInvoice).toBe(false);

    expect(invoice.items).toHaveLength(1);
    expect(invoice.items[0].product).toBe("Monthly Subscription Plan");
    expect(invoice.items[0].refInvoice).toBeUndefined();

    // Total must reconcile to record amount £22.00
    expect(to2dp(computeDisplayTotal(invoice))).toBe(22.00);
  });

  it("builds a Commission invoice correctly with ref invoice", () => {
    const record = {
      id: 2,
      invoiceId: "#72648253",
      invoiceNumber: "INV-2025-002",
      orderNumber: "ORD-72648253",
      refInvoice: "1235",
      type: "Commission",
      date: "06 Feb, 2025",
      amount: "£19.99",
    };

    const invoice = toSupplier22VegInvoiceMock(record);

    expect(invoice.invoiceNumber).toBe("INV-2025-002");
    expect(invoice.from.company).toBe("22 Veg Platform Ltd");
    expect(invoice.to.name).toBe("T&J Wholesale");
    expect(invoice.delivery).toBe(0);
    expect(invoice.is22VegInvoice).toBe(true);
    expect(invoice.hasRefInvoice).toBe(true);

    expect(invoice.items).toHaveLength(1);
    expect(invoice.items[0].product).toBe("Commission");
    expect(invoice.items[0].refInvoice).toBe("1235");

    // Total must reconcile to record amount £19.99
    expect(to2dp(computeDisplayTotal(invoice))).toBe(19.99);
  });
});
