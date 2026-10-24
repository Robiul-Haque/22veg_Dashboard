import { baseApi, type ApiResponse } from '../../api/baseApi';

export interface OrderTemplateItem {
  id?: string;
  name: string;
  category?: string;
  pack?: string;
  unit: string;
  quantity: number;
}

export interface BackendOrderTemplate {
  id: string;
  name: string;
  venueId: string;
  itemsCount?: number;
  totalEstimated?: number;
  createdAt: string;
  updatedAt: string;
  items: OrderTemplateItem[];
}

export interface CreateOrderTemplatePayload {
  name: string;
  items: Array<{
    name: string;
    category?: string;
    pack?: string;
    unit: string;
    quantity: number;
  }>;
}

export const templateApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrderTemplates: builder.query<ApiResponse<BackendOrderTemplate[]>, void>({
      query: () => ({
        url: '/order-templates',
        method: 'GET',
      }),
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: 'OrderTemplates' as const, id })),
              { type: 'OrderTemplates', id: 'LIST' },
            ]
          : [{ type: 'OrderTemplates', id: 'LIST' }],
    }),

    getOrderTemplateById: builder.query<ApiResponse<BackendOrderTemplate>, string>({
      query: (id) => ({
        url: `/order-templates/${id}`,
        method: 'GET',
      }),
      providesTags: (_result, _error, id) => [{ type: 'OrderTemplates', id }],
    }),

    createOrderTemplate: builder.mutation<ApiResponse<BackendOrderTemplate>, CreateOrderTemplatePayload>({
      query: (payload) => ({
        url: '/order-templates',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: [{ type: 'OrderTemplates', id: 'LIST' }],
    }),

    updateOrderTemplate: builder.mutation<
      ApiResponse<BackendOrderTemplate>,
      { id: string; data: CreateOrderTemplatePayload }
    >({
      query: ({ id, data }) => ({
        url: `/order-templates/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'OrderTemplates', id },
        { type: 'OrderTemplates', id: 'LIST' },
      ],
    }),

    deleteOrderTemplate: builder.mutation<ApiResponse<void>, string>({
      query: (id) => ({
        url: `/order-templates/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: 'OrderTemplates', id },
        { type: 'OrderTemplates', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetOrderTemplatesQuery,
  useLazyGetOrderTemplatesQuery,
  useGetOrderTemplateByIdQuery,
  useLazyGetOrderTemplateByIdQuery,
  useCreateOrderTemplateMutation,
  useUpdateOrderTemplateMutation,
  useDeleteOrderTemplateMutation,
} = templateApi;

export default templateApi;
