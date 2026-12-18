export type DocumentAudience = 'ALL' | 'VENUE' | 'SUPPLIER';

export type ManagedDocumentType =
  | 'VENUE_TERMS'
  | 'SUPPLIER_TERMS'
  | 'SUPPLIER_COMMERCIAL_SCHEDULE'
  | 'VENUE_CREDIT_TERMS'
  | 'PRIVACY_NOTICE'
  | 'COOKIE_POLICY';

export const DOCUMENT_TYPE_LABELS: Record<ManagedDocumentType, string> = {
  VENUE_TERMS: 'Venue Terms & Conditions',
  SUPPLIER_TERMS: 'Supplier Terms & Conditions',
  SUPPLIER_COMMERCIAL_SCHEDULE: 'Supplier Commercial Schedule & SLA',
  VENUE_CREDIT_TERMS: 'Venue Credit Terms and Application',
  PRIVACY_NOTICE: 'Privacy Notice',
  COOKIE_POLICY: 'Cookie Policy',
};

export interface ManagedDocument {
  id: string;
  type: ManagedDocumentType;
  title: string;
  audience: DocumentAudience;
  content: string;
  version: number;
  published: boolean;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentAcceptance {
  id: string;
  documentId: string;
  documentType: ManagedDocumentType;
  documentVersion: number;
  userId: string;
  acceptedAt: string;
  document?: {
    id: string;
    title: string;
    type: ManagedDocumentType;
    version: number;
  };
}
