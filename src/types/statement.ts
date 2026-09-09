export interface StatementRecord {
  id: string;
  supplierName: string;
  venueName?: string;
  statementMonth: string;
  totalInvoices: string;
  monthlySpent: string | number;
  creditNotes: number;
  createdAt?: string;
  venueId?: string;
  supplierId?: string;
  venue?: {
    id: string;
    fullName: string;
    email: string;
    company?: {
      companyName: string;
      tradingName?: string;
    };
  };
  supplier?: {
    id: string;
    fullName: string;
    email: string;
    company?: {
      companyName: string;
      tradingName?: string;
    };
  };
}

export interface StatementStat {
  title: string;
  value: string | number;
}

export interface StatementQueryParams {
  page?: number;
  limit?: number;
  fromMonth?: string;
  toMonth?: string;
}

export interface StatementData {
  records: StatementRecord[];
  stats: StatementStat[];
}
