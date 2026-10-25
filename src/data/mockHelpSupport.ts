// ─── Types ────────────────────────────────────────────────────────────────────

export type TicketStatus =
  | "Waiting for Your Reply"
  | "Waiting for Support"
  | "Resolved"
  | "Closed";

export interface SupportTicket {
  id: string;
  title: string;
  category: string;
  createdAt: string;
  lastReply: string;
  status: TicketStatus;
}

export type MessageSender = "me" | "support";
export type MessageType = "text" | "file";

export interface SupportMessage {
  id: number;
  sender: MessageSender;
  type: MessageType;
  avatar?: string;
  message: string;
  time?: string;
  delivered?: boolean;
  file?: {
    name: string;
    size: string;
    invoiceId?: string; // present when file is a downloadable invoice
    fileUrl?: string | null;
  };
}

export interface SupportConversation {
  id: string;
  title: string;
  createdAt: string;
  status: TicketStatus;
  messages: SupportMessage[];
}

export interface MockHelpSupport {
  tickets: SupportTicket[];
  activeTicketId: string;
  conversation: SupportConversation;
}

// ─── Invoice mock (matches Invoice.png) ───────────────────────────────────────

export interface InvoiceLineItem {
  product: string;
  category?: string;
  refInvoice?: string;
  unit?: string;
  price?: number;
  qty?: number;
  amount: number;
  isCredit?: boolean;
  date?: string;
}

export interface StatementLineRow {
  date: string;
  invoiceNo: string;
  purchaseOrder: string;
  total: number;
  isCredit?: boolean;
}

export interface StatementData {
  dateRange: string;
  rows: StatementLineRow[];
  contactEmail?: string;
  contactPhone?: string;
}

export interface InvoiceMock {
  invoiceNumber: string;
  date: string;
  orderNumber?: string;   // linked order, when available (e.g. order invoices)
  deliveryDate?: string;  // scheduled delivery date, when available
  status?: string;        // invoice status, when available
  isStatement?: boolean;
  isCreditNote?: boolean;
  is22VegInvoice?: boolean;
  isSubscription?: boolean;
  hasRefInvoice?: boolean;
  documentTitle?: string;
  statementData?: StatementData;
  from: {
    company: string;
    address1: string;
    address2: string;
  };
  to: {
    name: string;
    address1: string;
    address2: string;
  };
  items: InvoiceLineItem[];
  subtotal: number;
  delivery: number;
  discount?: number;  // optional discount in GBP, deducted from subtotal before VAT
  vatRate: number;
  bankDetails: string;
}

export const MOCK_INVOICE: InvoiceMock = {
  invoiceNumber: "123456",
  date: "20/02/2026",
  from: {
    company: "T&J Wholesale",
    address1: "Unit 8",
    address2: "New Covent Garden London SW2",
  },
  to: {
    name: "Alice Chef",
    address1: "92–96 De Beauvoire Road",
    address2: "London N1 4EN",
  },
  items: [
    { product: "Cherry Tomatoes", category: "Fresh Produce", unit: "kg", price: 25.00, qty: 1, amount: 25.00 },
    { product: "Potatoes (Maris Piper)", category: "Root Veg", unit: "10kg", price: 20.00, qty: 1, amount: 20.00 },
    { product: "Carrots (Washed)", category: "Root Veg", unit: "kg", price: 15.00, qty: 1, amount: 15.00 },
  ],
  subtotal: 60.00,
  delivery: 6.00,
  vatRate: 0.1,
  bankDetails: "T&J Wholesale Ltd Bank Account 1234 5678 Sort Code 20 20 20",
};

// ─── Main mock ────────────────────────────────────────────────────────────────

const mockHelpSupport: MockHelpSupport = {
  tickets: [
    {
      id: "SUP-2045",
      title: "Payment failed for invoice INV-8821",
      category: "Billing",
      createdAt: "2 Jun 2026",
      lastReply: "1 hour ago",
      status: "Waiting for Your Reply",
    },
    {
      id: "SUP-2041",
      title: "Missing items in order #ORD-44120",
      category: "Orders",
      createdAt: "31 May 2026",
      lastReply: "Yesterday",
      status: "Waiting for Support",
    },
    {
      id: "SUP-2032",
      title: "Credit request for damaged produce",
      category: "Credit Requests",
      createdAt: "25 May 2026",
      lastReply: "3 days ago",
      status: "Resolved",
    },
    {
      id: "SUP-2018",
      title: "Cannot log in from mobile app",
      category: "Technical",
      createdAt: "12 May 2026",
      lastReply: "2 weeks ago",
      status: "Closed",
    },
  ],

  activeTicketId: "SUP-2045",

  conversation: {
    id: "SUP-2045",
    title: "Payment failed for invoice INV-8821",
    createdAt: "2 Jun 2026",
    status: "Waiting for Your Reply",
    messages: [
      {
        id: 1,
        sender: "me",
        type: "text",
        message:
          "We tried paying invoice INV-8821 twice this morning and the card was declined even though funds are available. Could you check on your end?",
        time: "Received at 11",
        delivered: true,
      },
      {
        id: 2,
        sender: "support",
        type: "text",
        avatar: "AC",
        message:
          "Thanks for the details. I've pulled the gateway logs — looks like an AVS mismatch. Could you confirm the billing postcode on file matches the card?",
        time: "09:32",
      },
      {
        id: 3,
        sender: "support",
        type: "file",
        avatar: "AC",
        message: "I've attached a short guide on updating your billing address.",
        time: "09:35",
        file: {
          name: "billing-address-guide.pdf",
          size: "248 KB",
          invoiceId: "INV-8821",
        },
      },
    ],
  },
};

export default mockHelpSupport;
