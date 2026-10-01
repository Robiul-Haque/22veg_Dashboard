export type CreditRequestStatus = | "Review Credit Request" | "Credit Rejected" | "Credit Note created";

export type DisputeStatus = | "Pending" | "Solved" | "Solved by Admin";

export interface CreditRequest {
  id: string;
  orderNumber: string;
  date: string;
  itemsCount: number;
  clientName: string;
  amount: string;
  status: CreditRequestStatus;
  /** Optional — only present / displayed in the Dispute tab */
  disputeStatus?: DisputeStatus;
}

// ─── Detail view types ────────────────────────────────────────────────────────

export interface CreditNoteLineItem {
  id: string;
  qty: number;
  description: string;
  /** e.g. "Dirty", "Cherry" — shown as a green pill badge in the modal */
  category?: string;
  unitPrice: string;
  netAmount: string;
  /** e.g. "Missing Quantity" | "Damaged Delivery" — shown as reason text */
  total: string;
}

export interface CreditRequestDetail {
  /** Links back to CreditRequest.id */
  requestId: string;
  creditNoteRef: string;
  subtotal: string;
  creditNoteTotal: string;
  lineItems: CreditNoteLineItem[];
  /** Client email shown in Modal 2 confirmation banner */
  clientEmail?: string;
  /** Client/venue name shown in Modal 2 confirmation banner */
  venueName?: string;
}

export type SupplierCreditNoteStatus = "Approved" | "Pending" | "Applied";

export interface SupplierCreditNoteRecord {
  id: string;
  creditNoteNumber: string;
  orderNumber: string;
  venue: {
    name: string;
    address: string;
  };
  issueDate: string;
  reason: string;
  amount: number;
  status: SupplierCreditNoteStatus;
}