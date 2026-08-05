export type SupplierCreditNoteStatus = "Approved" | "Pending" | "Applied";

export interface SupplierCreditNoteRecord {
  id: string;
  creditNoteNumber: string; // e.g. "CN-2025-001"
  orderNumber: string; // e.g. "#72648252"
  venue: {
    name: string;
    address: string;
  };
  issueDate: string;
  reason: string;
  amount: number; // GBP
  status: SupplierCreditNoteStatus;
}

export const MOCK_SUPPLIER_CREDIT_NOTES: SupplierCreditNoteRecord[] = [
  {
    id: "cn-1",
    creditNoteNumber: "CN-2025-001",
    orderNumber: "#72648252",
    venue: { name: "Gourmet Bistro", address: "42 Baker Street, W1U 8ED" },
    issueDate: "07 Feb, 2025",
    reason: "Damaged Items on Delivery",
    amount: 40.0,
    status: "Approved",
  },
  {
    id: "cn-2",
    creditNoteNumber: "CN-2025-002",
    orderNumber: "#72648255",
    venue: { name: "The Farmhouse", address: "15 High Street, N1 9AL" },
    issueDate: "10 Feb, 2025",
    reason: "Shortage in Order Delivery",
    amount: 25.5,
    status: "Applied",
  },
  {
    id: "cn-3",
    creditNoteNumber: "CN-2025-003",
    orderNumber: "#72648258",
    venue: { name: "City Eats", address: "88 City Road, EC1V 2NX" },
    issueDate: "14 Feb, 2025",
    reason: "Quality Discrepancy Adjustment",
    amount: 60.0,
    status: "Approved",
  },
  {
    id: "cn-4",
    creditNoteNumber: "CN-2025-004",
    orderNumber: "#72648260",
    venue: { name: "Greenhouse Café", address: "10 Greenhouse Lane, SE1 4TR" },
    issueDate: "18 Feb, 2025",
    reason: "Returned Organic Produce",
    amount: 18.0,
    status: "Pending",
  },
  {
    id: "cn-5",
    creditNoteNumber: "CN-2025-005",
    orderNumber: "#72648262",
    venue: { name: "Artisan Bakery", address: "54 Commercial Street, E1 6LT" },
    issueDate: "21 Feb, 2025",
    reason: "Promotional Allowance Adjustment",
    amount: 35.0,
    status: "Approved",
  },
];
