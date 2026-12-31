import { baseApi, type ApiResponse } from '../../api/baseApi';
import type {
  UserProfile,
  AuthSuccessData,
  LoginPayload,
  RegisterVenuePayload,
  RegisterSupplierPayload,
  ChangePasswordPayload,
  ResetPasswordPayload,
  MessageResponse,
} from '../../../types/auth';

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<ApiResponse<AuthSuccessData>, LoginPayload>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['User', 'Auth'],
    }),

    registerVenue: builder.mutation<ApiResponse<AuthSuccessData>, RegisterVenuePayload>({
      query: (payload) => ({
        url: '/auth/register/venue',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['User', 'Auth', 'Venue'],
    }),

    registerSupplier: builder.mutation<ApiResponse<AuthSuccessData>, RegisterSupplierPayload>({
      query: (payload) => ({
        url: '/auth/register/supplier',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['User', 'Auth', 'Supplier'],
    }),

    getMe: builder.query<ApiResponse<UserProfile>, void>({
      query: () => ({
        url: '/auth/me',
        method: 'GET',
      }),
      providesTags: ['User'],
    }),

    refreshToken: builder.mutation<ApiResponse<AuthSuccessData>, void>({
      query: () => ({
        url: '/auth/refresh',
        method: 'POST',
      }),
    }),

    logout: builder.mutation<ApiResponse<MessageResponse>, { accessToken?: string | null } | void>({
      query: (arg) => ({
        url: '/auth/logout',
        method: 'POST',
        headers: arg?.accessToken
          ? { Authorization: `Bearer ${arg.accessToken}` }
          : undefined,
      }),
      invalidatesTags: ['User', 'Auth'],
    }),

    changePassword: builder.mutation<ApiResponse<MessageResponse>, ChangePasswordPayload>({
      query: (payload) => ({
        url: '/auth/change-password',
        method: 'PATCH',
        body: payload,
      }),
    }),

    forgotPassword: builder.mutation<ApiResponse<MessageResponse>, { email: string } | string>({
      query: (payload) => {
        const email = typeof payload === 'string' ? payload : payload.email;
        return {
          url: '/auth/forgot-password',
          method: 'POST',
          body: { email },
        };
      },
    }),

    resetPassword: builder.mutation<ApiResponse<MessageResponse>, ResetPasswordPayload>({
      query: (payload) => ({
        url: '/auth/reset-password',
        method: 'POST',
        body: payload,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterVenueMutation,
  useRegisterSupplierMutation,
  useGetMeQuery,
  useLazyGetMeQuery,
  useRefreshTokenMutation,
  useLogoutMutation,
  useChangePasswordMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;

export default authApi;
