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
} = creditApi;

export default creditApi;
