import type { OrderInvoiceRecord } from "../data/mockSupplierOrderInvoices";
import { MOCK_SUPPLIER_ORDERS } from "../data/mockSupplierOrders";
import type { InvoiceMock, InvoiceLineItem } from "../data/mockHelpSupport";
import { MOCK_INVOICE } from "../data/mockHelpSupport";

export const round2 = (n: number) => Math.round(n * 100) / 100;

export const extractUnit = (description: string): string => {
  const after = description.match(/x\s*(.+)/i);
  if (after) return after[1].trim();
  return description.split(/\s+/).pop() ?? description;
};

export const toInvoiceMock = (record: OrderInvoiceRecord): InvoiceMock => {
  const order = MOCK_SUPPLIER_ORDERS.find((o) => o.orderNumber === record.orderNumber);

  const delivery = Math.min(MOCK_INVOICE.delivery > 50 ? MOCK_INVOICE.delivery / 100 : MOCK_INVOICE.delivery, Math.max(0, record.amount));
  const vatRate = MOCK_INVOICE.vatRate;
  const subtotal = Math.max(0, (record.amount - delivery) / (1 + vatRate));

  let items: InvoiceLineItem[];

  const orderItemsTotal = order?.items.reduce((sum, i) => sum + i.totalPrice, 0) ?? 0;
  const orderTotal = orderItemsTotal > 0 ? orderItemsTotal : (order?.totalPrice ?? 0);

  if (order && order.items.length > 0 && orderTotal > 0) {
    const scale = subtotal / orderTotal;

    items = order.items.map((item) => ({
      product: item.name,
      category: "Produce",
      unit: extractUnit(item.quantityDescription),
      price: round2(item.unitPrice * scale),
      qty: item.quantity,
      amount: round2(item.totalPrice * scale),
    }));
    const target = round2(subtotal);
    const drift = round2(target - items.reduce((sum, i) => sum + i.amount, 0));
    if (drift !== 0 && items.length > 0) {
      const last = items[items.length - 1];
      items[items.length - 1] = { ...last, amount: round2(last.amount + drift) };
    }
  } else {
    items = [
      { product: "Cherry Tomatoes", category: "Produce", unit: "kg", price: round2(subtotal * 0.6), qty: 1, amount: round2(subtotal * 0.6) },
      { product: "Potatoes (Maris Piper)", category: "Produce", unit: "10kg", price: round2(subtotal * 0.4), qty: 1, amount: round2(subtotal * 0.4) },
    ];
  }

  const supplierCompany = "Veneta Wholesale Supplier";

  return {
    invoiceNumber: record.invoiceNumber,
    orderNumber: record.orderNumber,
    date: record.invoiceDate,
    deliveryDate: record.deliveryDate,
    status: record.status,
    from: {
      company: supplierCompany,
      address1: "12 Industrial Estate, London",
      address2: "E1 6LY",
    },
    to: {
      name: record.venue.name,
      address1: record.venue.address,
      address2: "",
    },
    items,
    subtotal: round2(subtotal),
    delivery,
    vatRate,
    bankDetails: `${supplierCompany} Ltd Bank Account 1234 5678 Sort Code 20 20 20`,
  };
};

export const toCreditNoteInvoiceMock = (request: { id: string; orderNumber: string; date: string; itemsCount: number; clientName: string; amount: string; status: string; disputeStatus?: string; }): InvoiceMock => {
  const amountNumber = Math.abs(parseFloat(request.amount.replace(/[^0-9.]/g, "")) || 0);
  const creditNoteRef = `CN-${request.orderNumber.replace(/^#/, "")}`;
  const supplierCompany = "Veneta Wholesale Supplier";

  const items: InvoiceLineItem[] = [
    {
      product: "Cherry Tomatoes (Damaged return credit)",
      unit: "kg",
      price: round2(amountNumber * 0.6),
      qty: 1,
      amount: round2(amountNumber * 0.6),
      isCredit: true,
    },
    {
      product: "Potatoes (Maris Piper) (Quality credit adjustment)",
      unit: "10kg",
      price: round2(amountNumber * 0.4),
      qty: 1,
      amount: round2(amountNumber * 0.4),
      isCredit: true,
    },
  ];

  return {
    invoiceNumber: creditNoteRef,
    orderNumber: request.orderNumber,
    date: request.date,
    status: request.status === "Credit Note created" ? "Approved Credit Note" : request.status,
    isCreditNote: true,
    documentTitle: "CREDIT NOTE",
    from: {
      company: supplierCompany,
      address1: "12 Industrial Estate, London",
      address2: "E1 6LY",
    },
    to: {
      name: request.clientName,
      address1: "Customer Venue",
      address2: "",
    },
    items,
    subtotal: amountNumber,
    delivery: 0,
    discount: 0,
    vatRate: 0,
    bankDetails: `${supplierCompany} Ltd Bank Account 1234 5678 Sort Code 20 20 20`,
  };
};