export interface BackendInvoice {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  orderNumber?: string | null;
  type: 'SUBSCRIPTION' | 'COMMISSION' | 'CREDIT_ACCOUNT' | 'CREDIT_NOTES' | string;
  date: string;
  amount: string | number;
  createdAt: string;
  venueId?: string | null;
  supplierId?: string | null;
}

export interface BackendOrderInvoice {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  deliveryDate?: string | null;
  amount: string | number;
  status: 'PAID' | 'FAILED' | 'PENDING';
  createdAt: string;
  orderId: string;
  order: {
    orderNumber: string;
    venue: {
      fullName: string;
      company?: {
        companyName: string;
        tradingAddress?: string;
      } | null;
    };
  };
}

export interface InvoicesQueryParams {
  page?: number;
  limit?: number;
  type?: string;
  fromMonth?: string;
  toMonth?: string;
}

export interface InvoiceRecord {
  id: string | number;
  invoiceId: string;
  invoiceNumber?: string;
  orderNumber?: string;
  refInvoice?: string;
  type: string;
  date: string;
  amount: string;
}

export type OrderInvoiceStatus = "Paid" | "OnAccount";

export interface OrderInvoiceRecord {
  id: string;
  invoiceNumber: string;
  orderNumber: string;
  venue: {
    name: string;
    address: string;
  };
  deliveryDate: string;
  invoiceDate: string;
  amount: number;
  status: OrderInvoiceStatus;
}

