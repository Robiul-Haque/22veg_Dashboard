import { baseApi, type ApiResponse } from './baseApi';
import type { SubscriptionOffer } from '../../types/subscriptionOffer';

export const subscriptionOfferApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSubscriptionOffer: builder.query<ApiResponse<SubscriptionOffer>, void>({
      query: () => ({ url: '/subscription-offers/free', method: 'GET' }),
      providesTags: [{ type: 'SubscriptionOffer', id: 'CURRENT' }],
    }),
    updateSubscriptionOffer: builder.mutation<ApiResponse<SubscriptionOffer>, Partial<SubscriptionOffer>>({
      query: (body) => ({ url: '/admin/subscription-offers/free', method: 'PUT', body }),
      invalidatesTags: [{ type: 'SubscriptionOffer', id: 'CURRENT' }],
    }),
  }),
});

export const {
  useGetSubscriptionOfferQuery,
  useUpdateSubscriptionOfferMutation,
} = subscriptionOfferApi;
