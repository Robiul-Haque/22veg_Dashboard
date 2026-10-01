import { baseApi, type ApiResponse } from '../../api/baseApi';
import type {
  BackendOrder,
  SupplierOrdersQueryParams,
  UpdateOrderStatusPayload,
} from '../../../types/order';

export const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all orders for the authenticated supplier
    getSupplierOrders: builder.query<ApiResponse<BackendOrder[]>, SupplierOrdersQueryParams | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params) {
          if (params.page) queryParams.append('page', params.page.toString());
          if (params.limit) queryParams.append('limit', params.limit.toString());
          if (params.status) queryParams.append('status', params.status);
          if (params.search) queryParams.append('search', params.search);
        }

        const qs = queryParams.toString();
        return {
          url: `/orders/supplier${qs ? `?${qs}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: 'Orders' as const, id })),
              { type: 'Orders', id: 'LIST' },
            ]
          : [{ type: 'Orders', id: 'LIST' }],
    }),

    // Get all orders for the authenticated venue
    getVenueOrders: builder.query<ApiResponse<BackendOrder[]>, SupplierOrdersQueryParams | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params) {
          if (params.page) queryParams.append('page', params.page.toString());
          if (params.limit) queryParams.append('limit', params.limit.toString());
          if (params.status) queryParams.append('status', params.status);
          if (params.search) queryParams.append('search', params.search);
        }

        const qs = queryParams.toString();
        return {
          url: `/orders/venue${qs ? `?${qs}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: 'Orders' as const, id })),
              { type: 'Orders', id: 'VENUE_LIST' },
            ]
          : [{ type: 'Orders', id: 'VENUE_LIST' }],
    }),

    // Get a single order by ID
    getOrderById: builder.query<ApiResponse<BackendOrder>, string>({
      query: (id) => ({
        url: `/orders/${id}`,
        method: 'GET',
      }),
      providesTags: (_result, _error, id) => [{ type: 'Orders', id }],
    }),

    // Update order status (CONFIRMED, DELIVERED, CANCELLED, etc.)
    updateOrderStatus: builder.mutation<ApiResponse<BackendOrder>, UpdateOrderStatusPayload>({
      query: ({ id, status }) => ({
        url: `/orders/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Orders', id },
        { type: 'Orders', id: 'LIST' },
        { type: 'Orders', id: 'VENUE_LIST' },
      ],
    }),
  }),
});

export const {
  useGetSupplierOrdersQuery,
  useLazyGetSupplierOrdersQuery,
  useGetVenueOrdersQuery,
  useLazyGetVenueOrdersQuery,
  useGetOrderByIdQuery,
  useLazyGetOrderByIdQuery,
  useUpdateOrderStatusMutation,
} = orderApi;

export default orderApi;
