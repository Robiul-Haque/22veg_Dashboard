import { baseApi, type ApiResponse } from '../../api/baseApi';
import type { BackendInvoice, BackendOrderInvoice, InvoicesQueryParams } from '../../../types/invoice';

export const invoiceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get 22 Veg platform invoices (Subscription, Commission, Credit Account, Credit Notes)
    getInvoices: builder.query<ApiResponse<BackendInvoice[]>, InvoicesQueryParams | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params) {
          if (params.page) queryParams.append('page', params.page.toString());
          if (params.limit) queryParams.append('limit', params.limit.toString());
          if (params.type && params.type !== 'all') queryParams.append('type', params.type);
        }

        const qs = queryParams.toString();
        return {
          url: `/invoices${qs ? `?${qs}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: 'Invoices' as const, id })),
              { type: 'Invoices', id: 'LIST' },
            ]
          : [{ type: 'Invoices', id: 'LIST' }],
    }),

    // Get order-related invoices (Supplier -> Venue)
    getOrderInvoices: builder.query<ApiResponse<BackendOrderInvoice[]>, InvoicesQueryParams | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params) {
          if (params.page) queryParams.append('page', params.page.toString());
          if (params.limit) queryParams.append('limit', params.limit.toString());
        }

        const qs = queryParams.toString();
        return {
          url: `/invoices/order-invoices${qs ? `?${qs}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: 'Invoices' as const, id: `ORDER_${id}` })),
              { type: 'Invoices', id: 'ORDER_LIST' },
            ]
          : [{ type: 'Invoices', id: 'ORDER_LIST' }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetInvoicesQuery,
  useLazyGetInvoicesQuery,
  useGetOrderInvoicesQuery,
  useLazyGetOrderInvoicesQuery,
} = invoiceApi;

export default invoiceApi;
