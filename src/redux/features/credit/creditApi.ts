import { baseApi, type ApiResponse } from '../../api/baseApi';

export interface BackendCreditRequest {
  id: string;
  itemsCount: number;
  amount: string | number;
  status: 'REVIEW' | 'REJECTED' | 'APPROVED';
  disputeStatus?: 'PENDING' | 'SOLVED' | 'SOLVED_BY_ADMIN' | null;
  createdAt: string;
  orderId: string;
  order: {
    orderNumber: string;
    venue: {
      fullName: string;
      email?: string;
      company?: { companyName: string } | null;
    };
  };
  creditNote?: {
    id: string;
    creditNoteRef: string;
    subtotal: string | number;
    total: string | number;
    lineItems?: Array<{
      id: string;
      qty: number;
      description: string;
      category?: string | null;
      unitPrice: string | number;
      netAmount: string | number;
      total: string | number;
    }>;
  } | null;
}

export interface BackendSupplierCreditNote {
  id: string;
  creditNoteNumber: string;
  orderNumber: string;
  venueName: string;
  venueAddress: string;
  issueDate: string;
  reason: string;
  amount: string | number;
  status: 'PENDING' | 'APPROVED' | 'APPLIED' | 'REJECTED';
  createdAt: string;
}

export interface VenueCreditApplicationRecord {
  id: string;
  venueId: string;
  venueName: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  companyNumber: string;
  requestedLimit: string;
  requestedTerms: string;
  applicationDate: string;
  status: string;
  approvedLimit?: string | null;
  approvedTerms?: string | null;
  reviewedDate?: string | null;
}

export interface VenueCreditApplicationState {
  application: VenueCreditApplicationRecord | null;
  creditTermsDocument: {
    id: string;
    title: string;
    content: string;
    version: number;
    publishedAt?: string | null;
  } | null;
  creditTermsAccepted: boolean;
  creditTermsAcceptedAt?: string | null;
  defaults: {
    businessInformation: Record<string, string>;
    director: Record<string, string>;
    bankingDetails: Record<string, string>;
    tradeReferences: {
      reference1: Record<string, string>;
      reference2: Record<string, string>;
    };
  };
}

export interface SubmitVenueCreditApplicationPayload {
  businessInformation: Record<string, string>;
  director: Record<string, string>;
  bankingDetails: Record<string, string>;
  tradeReferences: {
    reference1: Record<string, string>;
    reference2?: Record<string, string>;
  };
  requestedLimit?: string;
  requestedTerms?: string;
  acceptedCreditTermsDocumentId?: string;
}

export const creditApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCreditRequests: builder.query<
      ApiResponse<BackendCreditRequest[]>,
      { page?: number; limit?: number; tab?: string } | void
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params) {
          if (params.page) queryParams.append('page', params.page.toString());
          if (params.limit) queryParams.append('limit', params.limit.toString());
          if (params.tab) queryParams.append('tab', params.tab);
        }

        const qs = queryParams.toString();
        return {
          url: `/credit-requests${qs ? `?${qs}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: 'CreditRequests' as const, id })),
              { type: 'CreditRequests', id: 'LIST' },
            ]
          : [{ type: 'CreditRequests', id: 'LIST' }],
    }),

    getCreditRequestById: builder.query<ApiResponse<BackendCreditRequest>, string>({
      query: (id) => ({
        url: `/credit-requests/${id}`,
        method: 'GET',
      }),
      providesTags: (_res, _err, id) => [{ type: 'CreditRequests', id }],
    }),

    updateCreditRequest: builder.mutation<
      ApiResponse<{ message: string }>,
      { id: string; status: 'APPROVED' | 'REJECTED'; lineItems?: any[]; creditNoteRef?: string }
    >({
      query: ({ id, ...body }) => ({
        url: `/credit-requests/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: (_res, _err, { id }) => [
        { type: 'CreditRequests', id },
        { type: 'CreditRequests', id: 'LIST' },
      ],
    }),

    getSupplierCreditNotes: builder.query<
      ApiResponse<BackendSupplierCreditNote[]>,
      { page?: number; limit?: number; search?: string } | void
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params) {
          if (params.page) queryParams.append('page', params.page.toString());
          if (params.limit) queryParams.append('limit', params.limit.toString());
          if (params.search) queryParams.append('search', params.search);
        }

        const qs = queryParams.toString();
        return {
          url: `/credit-requests/notes${qs ? `?${qs}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: 'CreditNotes' as const, id })),
              { type: 'CreditNotes', id: 'LIST' },
            ]
          : [{ type: 'CreditNotes', id: 'LIST' }],
    }),

    getVenueCreditApplication: builder.query<ApiResponse<VenueCreditApplicationState>, void>({
      query: () => ({ url: '/credit-requests/application', method: 'GET' }),
      providesTags: [{ type: 'CreditRequests', id: 'APPLICATION' }],
    }),

    submitVenueCreditApplication: builder.mutation<
      ApiResponse<VenueCreditApplicationRecord>,
      SubmitVenueCreditApplicationPayload
    >({
      query: (body) => ({
        url: '/credit-requests/application',
        method: 'POST',
        body,
      }),
      invalidatesTags: [
        { type: 'CreditRequests', id: 'APPLICATION' },
        { type: 'DocumentAcceptances', id: 'LIST' },
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetCreditRequestsQuery,
  useLazyGetCreditRequestsQuery,
  useGetCreditRequestByIdQuery,
  useUpdateCreditRequestMutation,
  useGetSupplierCreditNotesQuery,
  useLazyGetSupplierCreditNotesQuery,
  useGetVenueCreditApplicationQuery,
  useSubmitVenueCreditApplicationMutation,
} = creditApi;

export default creditApi;
