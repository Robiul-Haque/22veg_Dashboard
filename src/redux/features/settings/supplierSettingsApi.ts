import { baseApi, type ApiResponse } from '../../api/baseApi';
import type {
  CompanySettings,
  DeliverySettings,
  AccountOwnerSettings,
  PaymentSettings,
  NotificationSettingItem,
  TeamMemberItem,
  InviteTeamMemberPayload,
  BillingSubscriptionData,
} from '../../../types/supplierSettings';

export const supplierSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Company Settings
    getCompanySettings: builder.query<ApiResponse<CompanySettings>, void>({
      query: () => ({
        url: '/settings/company',
        method: 'GET',
      }),
      providesTags: [{ type: 'Settings', id: 'COMPANY' }],
    }),

    updateCompanySettings: builder.mutation<ApiResponse<CompanySettings>, Partial<CompanySettings>>({
      query: (body) => ({
        url: '/settings/company',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: [{ type: 'Settings', id: 'COMPANY' }],
    }),

    // 2. Delivery Settings (Supplier-specific)
    getDeliverySettings: builder.query<ApiResponse<DeliverySettings>, void>({
      query: () => ({
        url: '/delivery',
        method: 'GET',
      }),
      providesTags: [{ type: 'Settings', id: 'DELIVERY' }],
    }),

    updateDeliverySettings: builder.mutation<ApiResponse<DeliverySettings>, Partial<DeliverySettings>>({
      query: (body) => ({
        url: '/delivery',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: [{ type: 'Settings', id: 'DELIVERY' }],
    }),

    // 3. Account Owner Settings
    getAccountOwnerSettings: builder.query<ApiResponse<AccountOwnerSettings>, void>({
      query: () => ({
        url: '/settings/account-owner',
        method: 'GET',
      }),
      providesTags: [{ type: 'Settings', id: 'OWNER' }, 'User'],
    }),

    updateAccountOwnerSettings: builder.mutation<ApiResponse<AccountOwnerSettings>, FormData | Partial<AccountOwnerSettings>>({
      query: (body) => ({
        url: '/settings/account-owner',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: [{ type: 'Settings', id: 'OWNER' }, 'User'],
    }),

    // 4. Payment Settings
    getPaymentSettings: builder.query<ApiResponse<PaymentSettings>, void>({
      query: () => ({
        url: '/settings/payment',
        method: 'GET',
      }),
      providesTags: [{ type: 'Settings', id: 'PAYMENT' }],
    }),

    updatePaymentSettings: builder.mutation<ApiResponse<PaymentSettings>, Partial<PaymentSettings>>({
      query: (body) => ({
        url: '/settings/payment',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: [{ type: 'Settings', id: 'PAYMENT' }],
    }),

    // 5. Notification Settings
    getNotificationSettings: builder.query<ApiResponse<NotificationSettingItem[]>, void>({
      query: () => ({
        url: '/settings/notifications',
        method: 'GET',
      }),
      providesTags: [{ type: 'Settings', id: 'NOTIFICATIONS' }],
    }),

    updateNotificationSettings: builder.mutation<ApiResponse<{ message: string }>, { id: string; enabled: boolean }[]>({
      query: (body) => ({
        url: '/settings/notifications',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: [{ type: 'Settings', id: 'NOTIFICATIONS' }],
    }),

    // 6. Team Members
    getTeamMembers: builder.query<ApiResponse<TeamMemberItem[]>, void>({
      query: () => ({
        url: '/team-members',
        method: 'GET',
      }),
      providesTags: ['TeamMembers'],
    }),

    inviteTeamMember: builder.mutation<ApiResponse<TeamMemberItem>, InviteTeamMemberPayload>({
      query: (body) => ({
        url: '/team-members/invite',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['TeamMembers'],
    }),

    updateTeamMember: builder.mutation<ApiResponse<TeamMemberItem>, { id: string; data: Partial<InviteTeamMemberPayload> }>({
      query: ({ id, data }) => ({
        url: `/team-members/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['TeamMembers'],
    }),

    deleteTeamMember: builder.mutation<ApiResponse<{ message: string }>, string>({
      query: (id) => ({
        url: `/team-members/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['TeamMembers'],
    }),

    // 7. Billing & Subscription
    getBillingSubscription: builder.query<ApiResponse<BillingSubscriptionData>, void>({
      query: () => ({
        url: '/billing',
        method: 'GET',
      }),
      providesTags: [{ type: 'Settings', id: 'BILLING' }],
    }),

    upgradeBillingPlan: builder.mutation<ApiResponse<BillingSubscriptionData>, { planName: string; price: number }>({
      query: (body) => ({
        url: '/billing/upgrade',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Settings', id: 'BILLING' }],
    }),

    cancelBillingSubscription: builder.mutation<ApiResponse<{ message?: string }>, void>({
      query: () => ({
        url: '/billing/cancel',
        method: 'POST',
      }),
      invalidatesTags: [{ type: 'Settings', id: 'BILLING' }],
    }),

    // 7. Stripe Checkout (Order Payment)
    createStripeOrderCheckout: builder.mutation<
      ApiResponse<{
        mode: string;
        paymentIntentId: string;
        clientSecret: string;
        amount: number;
        currency: string;
        status: string;
      }>,
      { orderId: string }
    >({
      query: (body) => ({
        url: '/stripe/checkout/order',
        method: 'POST',
        body,
      }),
    }),

    // 8. Stripe Checkout (Subscription)
    createStripeSubscriptionCheckout: builder.mutation<
      ApiResponse<{
        mode: string;
        sessionId: string;
        url: string;
        plan: string;
        price: number;
        trialDays: number;
      }>,
      { planType: string; successUrl?: string; cancelUrl?: string }
    >({
      query: (body) => ({
        url: '/stripe/checkout/subscription',
        method: 'POST',
        body,
      }),
    }),

    // 9. Supplier Stripe Connect
    getStripeConnectStatus: builder.query<
      ApiResponse<{
        connected: boolean;
        onboarded: boolean;
        accountId: string | null;
        chargesEnabled: boolean;
        payoutsEnabled: boolean;
        mode: string;
        reconnectRequired?: boolean;
      }>,
      void
    >({
      query: () => ({
        url: '/stripe/connect/status',
        method: 'GET',
      }),
      providesTags: [{ type: 'Settings', id: 'PAYMENT' }],
    }),

    createStripeConnectOnboarding: builder.mutation<
      ApiResponse<{
        mode: string;
        accountId: string;
        onboarded: boolean;
        url: string;
        message?: string;
      }>,
      { returnUrl?: string; refreshUrl?: string } | void
    >({
      query: (body) => ({
        url: '/stripe/connect/onboard',
        method: 'POST',
        body: body || {},
      }),
      invalidatesTags: [{ type: 'Settings', id: 'PAYMENT' }],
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
  useGetNotificationSettingsQuery,
  useUpdateNotificationSettingsMutation,
  useGetTeamMembersQuery,
  useInviteTeamMemberMutation,
  useUpdateTeamMemberMutation,
  useDeleteTeamMemberMutation,
  useGetBillingSubscriptionQuery,
  useUpgradeBillingPlanMutation,
  useCancelBillingSubscriptionMutation,
  useGetStripeConnectStatusQuery,
  useCreateStripeConnectOnboardingMutation,
  useCreateStripeOrderCheckoutMutation,
  useCreateStripeSubscriptionCheckoutMutation,
} = supplierSettingsApi;

