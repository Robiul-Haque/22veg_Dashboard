import { baseApi, type ApiResponse } from '../../api/baseApi';
import type {
  ProductImport,
  ProductImportQuery,
} from '../../../types/productImport';

export const productImportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Upload PDF catalog (multipart/form-data)
    uploadPdfCatalog: builder.mutation<ApiResponse<ProductImport>, FormData>({
      query: (formData) => ({
        url: '/product-imports',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['ProductImports', 'Products'],
    }),

    // List all past/current imports for the supplier
    listProductImports: builder.query<ApiResponse<ProductImport[]>, ProductImportQuery | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params) {
          if (params.page) queryParams.append('page', params.page.toString());
          if (params.limit) queryParams.append('limit', params.limit.toString());
          if (params.status) queryParams.append('status', params.status);
        }

        const qs = queryParams.toString();
        return {
          url: `/product-imports${qs ? `?${qs}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: ['ProductImports'],
    }),

    // Get specific product import status & parse errors (used for polling & inspection)
    getProductImportById: builder.query<ApiResponse<ProductImport>, string>({
      query: (id) => ({
        url: `/product-imports/${id}`,
        method: 'GET',
      }),
      providesTags: (_result, _error, id) => [{ type: 'ProductImports', id }],
    }),

    // Cancel an in-flight import
    cancelProductImport: builder.mutation<ApiResponse<ProductImport>, string>({
      query: (id) => ({
        url: `/product-imports/${id}/cancel`,
        method: 'POST',
      }),
      invalidatesTags: ['ProductImports'],
    }),
  }),
});

export const {
  useUploadPdfCatalogMutation,
  useUploadPdfCatalogMutation: useUploadPriceListCatalogMutation,
  useListProductImportsQuery,
  useLazyListProductImportsQuery,
  useGetProductImportByIdQuery,
  useLazyGetProductImportByIdQuery,
  useCancelProductImportMutation,
} = productImportApi;

export default productImportApi;
