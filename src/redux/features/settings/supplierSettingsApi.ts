import { baseApi, type ApiResponse } from '../../api/baseApi';
import type {
  CompanySettings,
  DeliverySettings,
  AccountOwnerSettings,
  PaymentSettings,
} from '../../../types/supplierSettings';

export const supplierSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Company Settings
    getCompanySettings: builder.query<ApiResponse<CompanySettings>, void>({
      query: () => ({
        url: '/settings/company',
        method: 'GET',
      }),
      providesTags: ['Settings'],
    }),

    updateCompanySettings: builder.mutation<ApiResponse<CompanySettings>, Partial<CompanySettings>>({
      query: (body) => ({
        url: '/settings/company',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Settings'],
    }),

    // 2. Delivery Settings (Supplier-specific)
    getDeliverySettings: builder.query<ApiResponse<DeliverySettings>, void>({
      query: () => ({
        url: '/delivery',
        method: 'GET',
      }),
      providesTags: ['Settings'],
    }),

    updateDeliverySettings: builder.mutation<ApiResponse<DeliverySettings>, Partial<DeliverySettings>>({
      query: (body) => ({
        url: '/delivery',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Settings'],
    }),

    // 3. Account Owner Settings
    getAccountOwnerSettings: builder.query<ApiResponse<AccountOwnerSettings>, void>({
      query: () => ({
        url: '/settings/account-owner',
        method: 'GET',
      }),
      providesTags: ['Settings', 'User'],
    }),

    updateAccountOwnerSettings: builder.mutation<ApiResponse<AccountOwnerSettings>, FormData | Partial<AccountOwnerSettings>>({
      query: (body) => ({
        url: '/settings/account-owner',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Settings', 'User'],
    }),

    // 4. Payment Settings
    getPaymentSettings: builder.query<ApiResponse<PaymentSettings>, void>({
      query: () => ({
        url: '/settings/payment',
        method: 'GET',
      }),
      providesTags: ['Settings'],
    }),

    updatePaymentSettings: builder.mutation<ApiResponse<PaymentSettings>, Partial<PaymentSettings>>({
      query: (body) => ({
        url: '/settings/payment',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Settings'],
    }),
  }),
});

export const {
  useGetCompanySettingsQuery,
  useUpdateCompanySettingsMutation,
  useGetDeliverySettingsQuery,
  useUpdateDeliverySettingsMutation,
  useGetAccountOwnerSettingsQuery,
  useUpdateAccountOwnerSettingsMutation,
  useGetPaymentSettingsQuery,
  useUpdatePaymentSettingsMutation,
} = supplierSettingsApi;
