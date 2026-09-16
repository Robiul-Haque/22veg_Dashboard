import { baseApi, type ApiResponse } from '../../api/baseApi';
import type { SupplierReview, ReviewSummary, CreateReviewDto } from '../../../types/supplierReview';

export interface ReviewsResponseData {
  reviews: SupplierReview[];
  summary: ReviewSummary;
}

export const reviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSupplierReviews: builder.query<
      ApiResponse<ReviewsResponseData>,
      { page?: number; limit?: number; supplierId?: string; myReviews?: boolean } | void
    >({
      query: (params) => ({
        url: '/reviews',
        method: 'GET',
        params: params || undefined,
      }),
      providesTags: (result) =>
        result?.data?.reviews
          ? [
              ...result.data.reviews.map(({ id }) => ({ type: 'Reviews' as const, id })),
              { type: 'Reviews', id: 'LIST' },
            ]
          : [{ type: 'Reviews', id: 'LIST' }],
    }),

    getReviewSummary: builder.query<ApiResponse<ReviewSummary>, { supplierId?: string } | void>({
      query: (params) => ({
        url: '/reviews/summary',
        method: 'GET',
        params: params || undefined,
      }),
      providesTags: [{ type: 'Reviews', id: 'SUMMARY' }],
    }),

    getReviewById: builder.query<ApiResponse<SupplierReview>, string>({
      query: (id) => ({
        url: `/reviews/${id}`,
        method: 'GET',
      }),
      providesTags: (_res, _err, id) => [{ type: 'Reviews', id }],
    }),

    createReview: builder.mutation<ApiResponse<SupplierReview>, CreateReviewDto>({
      query: (body) => ({
        url: '/reviews',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Reviews', id: 'LIST' }, { type: 'Reviews', id: 'SUMMARY' }],
    }),

    deleteReview: builder.mutation<ApiResponse<{ id: string; deleted: boolean }>, string>({
      query: (id) => ({
        url: `/reviews/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Reviews', id: 'LIST' }, { type: 'Reviews', id: 'SUMMARY' }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetSupplierReviewsQuery,
  useGetReviewSummaryQuery,
  useGetReviewByIdQuery,
  useCreateReviewMutation,
  useDeleteReviewMutation,
} = reviewApi;
