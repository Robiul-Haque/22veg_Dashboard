export type ProductImportStatus =
  | 'PENDING'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'PARTIAL'
  | 'FAILED'
  | 'CANCELLED';

export interface ProductImportErrorItem {
  id: string;
  rowNumber?: number | null;
  rawLine?: string | null;
  reason: string;
  createdAt: string;
  importId?: string;
}

export interface ProductImport {
  id: string;
  fileName: string;
  filePath: string;
  fileSize: number;
  status: ProductImportStatus;
  totalRows: number;
  processedRows: number;
  successfulRows: number;
  failedRows: number;
  skippedRows: number;
  updatedRows: number;
  errorMessage?: string | null;
  startedAt?: string | null;
  completedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  supplierId: string;
  fileType?: 'EXCEL' | 'CSV' | 'PDF' | 'TXT' | string;
  replacePrevious?: boolean;
  errors?: ProductImportErrorItem[];
  _count?: {
    errors: number;
  };
}

export interface ProductImportQuery {
  page?: number;
  limit?: number;
  status?: ProductImportStatus;
}
