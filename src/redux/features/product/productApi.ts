import { baseApi, type ApiResponse } from '../../api/baseApi';
import type {
  ProductItem,
  ProductListQuery,
  ProductCategory,
  CreateProductPayload,
  UpdateProductPayload,
  BulkUpdateProductItem,
} from '../../../types/product';

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get products for supplier management view
    getSupplierProducts: builder.query<ApiResponse<ProductItem[]>, ProductListQuery | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params) {
          if (params.page) queryParams.append('page', params.page.toString());
          if (params.limit) queryParams.append('limit', params.limit.toString());
          if (params.search) queryParams.append('search', params.search);
          if (params.category) queryParams.append('category', params.category);
          if (params.status) queryParams.append('status', params.status);
        }

        const qs = queryParams.toString();
        return {
          url: `/products/manage${qs ? `?${qs}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: ['Products'],
    }),

    // Get products for venue browsing
    getVenueProducts: builder.query<ApiResponse<ProductItem[]>, ProductListQuery | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params) {
          if (params.page) queryParams.append('page', params.page.toString());
          if (params.limit) queryParams.append('limit', params.limit.toString());
          if (params.search) queryParams.append('search', params.search);
          if (params.category) queryParams.append('category', params.category);
          if (params.status) queryParams.append('status', params.status);
        }

        const qs = queryParams.toString();
        return {
          url: `/products${qs ? `?${qs}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: ['Products'],
    }),

    // Get single product by ID
    getProductById: builder.query<ApiResponse<ProductItem>, string>({
      query: (id) => ({
        url: `/products/${id}`,
        method: 'GET',
      }),
      providesTags: (_result, _error, id) => [{ type: 'Products', id }],
    }),

    // Get product categories
    getCategories: builder.query<ApiResponse<ProductCategory[]>, void>({
      query: () => ({
        url: '/products/categories',
        method: 'GET',
      }),
    }),

    // Create a new product
    createProduct: builder.mutation<ApiResponse<ProductItem>, CreateProductPayload>({
      query: (payload) => ({
        url: '/products',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Products'],
    }),

    // Update single product
    updateProduct: builder.mutation<ApiResponse<ProductItem>, { id: string; data: UpdateProductPayload }>({
      query: ({ id, data }) => ({
        url: `/products/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Products'],
    }),

    // Bulk update products
    bulkUpdateProducts: builder.mutation<ApiResponse<{ count: number }>, BulkUpdateProductItem[]>({
      query: (updates) => ({
        url: '/products/bulk',
        method: 'PATCH',
        body: updates,
      }),
      invalidatesTags: ['Products'],
    }),

    // Toggle product favourite
    toggleProductFavourite: builder.mutation<ApiResponse<ProductItem>, { id: string; favourite?: boolean } | string>({
      query: (arg) => {
        const id = typeof arg === 'string' ? arg : arg.id;
        const body = typeof arg === 'object' && arg.favourite !== undefined ? { favourite: arg.favourite } : {};
        return {
          url: `/products/${id}/favourite`,
          method: 'PATCH',
          body,
        };
      },
      invalidatesTags: ['Products'],
    }),
  }),
});

export const {
  useGetSupplierProductsQuery,
  useLazyGetSupplierProductsQuery,
  useGetVenueProductsQuery,
  useLazyGetVenueProductsQuery,
  useGetProductByIdQuery,
  useLazyGetProductByIdQuery,
  useGetCategoriesQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useBulkUpdateProductsMutation,
  useToggleProductFavouriteMutation,
} = productApi;

export default productApi;
