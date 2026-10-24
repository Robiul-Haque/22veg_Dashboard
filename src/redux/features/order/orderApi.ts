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
    // Create a new order by venue
    createVenueOrder: builder.mutation<ApiResponse<BackendOrder>, import('../../../types/order').CreateVenueOrderPayload>({
      query: (payload) => ({
        url: '/orders/venue',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: [
        { type: 'Orders', id: 'LIST' },
        { type: 'Orders', id: 'VENUE_LIST' },
      ],
    }),

    // Confirm an order by venue
    confirmVenueOrder: builder.mutation<ApiResponse<BackendOrder>, string>({
      query: (orderId) => ({
        url: `/orders/${orderId}/confirm`,
        method: 'PATCH',
      }),
      invalidatesTags: (_result, _error, orderId) => [
        { type: 'Orders', id: orderId },
        { type: 'Orders', id: 'LIST' },
        { type: 'Orders', id: 'VENUE_LIST' },
      ],
    }),

    // Cancel order
    cancelOrder: builder.mutation<ApiResponse<BackendOrder>, string>({
      query: (orderId) => ({
        url: `/orders/${orderId}/cancel`,
        method: 'PATCH',
      }),
      invalidatesTags: (_result, _error, orderId) => [
        { type: 'Orders', id: orderId },
        { type: 'Orders', id: 'LIST' },
        { type: 'Orders', id: 'VENUE_LIST' },
      ],
    }),

    // Create credit request for an order
    createOrderCreditRequest: builder.mutation<
      ApiResponse<any>,
      { orderId: string; itemsCount: number; amount: number; lineItems?: any[] }
    >({
      query: ({ orderId, ...body }) => ({
        url: `/orders/${orderId}/credit-request`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (_result, _error, { orderId }) => [
        { type: 'Orders', id: orderId },
        { type: 'Orders', id: 'VENUE_LIST' },
        'CreditRequests',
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
  useCreateVenueOrderMutation,
  useConfirmVenueOrderMutation,
  useCancelOrderMutation,
  useCreateOrderCreditRequestMutation,
} = orderApi;

export default orderApi;
