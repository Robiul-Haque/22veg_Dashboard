import { describe, expect, it } from "vitest";
import { toOrderInvoiceMock, toSupplier22VegInvoiceMock } from "./orderPdf";
import { round2 } from "./orderInvoice";
import { mockOrders } from "../data/mockOrders";
import type { Order } from "../types/order";
import type { InvoiceMock } from "../data/mockHelpSupport";
import { MOCK_INVOICE } from "../data/mockHelpSupport";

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

      expect(invoice.items.length).toBeGreaterThanOrEqual(1);
      expect(["Organic Produce Selection", "Order items"]).toContain(invoice.items[0].product);
      expect(invoice.items[0].qty).toBeGreaterThanOrEqual(1);
      const expectedAmount = (order.status === "Confirmation_Needed" || order.status === "Pending")
        ? round2(invoice.subtotal + 25)
        : round2(invoice.subtotal);
      expect(invoice.items[0].amount).toBe(expectedAmount);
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
    expect(invoice.to.name).toBe("Veneta Wholesale Supplier");
    expect(invoice.delivery).toBe(0);

    expect(invoice.items).toHaveLength(1);
    expect(invoice.items[0].product).toBe("Supplier Subscription Plan — 22 Veg Platform");
    expect(invoice.items[0].category).toBe("Subscription");
    expect(invoice.items[0].unit).toBe("Month");

    // Product list must not contain produce items
    const productNames = invoice.items.map((i) => i.product.toLowerCase());
    expect(productNames).not.toContain("carrots");
    expect(productNames).not.toContain("onions");

    // Total must reconcile to record amount £22.00
    expect(to2dp(computeDisplayTotal(invoice))).toBe(22.00);
  });

  it("builds a Commission invoice correctly without venue order product list", () => {
    const record = {
      id: 2,
      invoiceId: "#72648253",
      invoiceNumber: "INV-2025-002",
      orderNumber: "ORD-72648253",
      type: "Commission",
      date: "06 Feb, 2025",
      amount: "£19.99",
    };

    const invoice = toSupplier22VegInvoiceMock(record);

    expect(invoice.invoiceNumber).toBe("INV-2025-002");
    expect(invoice.from.company).toBe("22 Veg Platform Ltd");
    expect(invoice.to.name).toBe("Veneta Wholesale Supplier");
    expect(invoice.delivery).toBe(0);

    expect(invoice.items).toHaveLength(1);
    expect(invoice.items[0].product).toBe("Commission Fee — 22 Veg Platform");
    expect(invoice.items[0].category).toBe("Commission");
    expect(invoice.items[0].unit).toBe("Fee");

    // Total must reconcile to record amount £19.99
    expect(to2dp(computeDisplayTotal(invoice))).toBe(19.99);
  });
});

