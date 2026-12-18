import { createApi, fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import type { RootState } from '../store';
import { setCredentials, logOut } from '../features/auth/authSlice';
import { config } from '../../config/env';

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Array<{ field: string; message: string }>;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
  };
}

const rawBaseQuery = fetchBaseQuery({
  baseUrl: config.apiBaseUrl,
  credentials: 'include', // Includes HTTP-only cookies for refresh tokens
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;
    const token =
      state.auth?.accessToken ||
      state.auth?.token ||
      (typeof window !== 'undefined' ? localStorage.getItem('veneta_access_token') : null);

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    if (headers.get('Content-Type') === 'multipart/form-data') {
      headers.delete('Content-Type');
    } else if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    return headers;
  },
});

// Production-grade baseQuery with automatic 401 re-authentication
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // If args body is FormData, remove Content-Type so browser sets boundary automatically
  if (typeof args !== 'string' && args.body instanceof FormData) {
    if (args.headers) {
      if (args.headers instanceof Headers) {
        args.headers.delete('Content-Type');
      } else if (typeof args.headers === 'object') {
        delete (args.headers as Record<string, any>)['Content-Type'];
      }
    }
  }

  let result = await rawBaseQuery(args, api, extraOptions);

  const endpointUrl = typeof args === 'string' ? args : args.url;
  const isAuthEndpoint =
    endpointUrl.includes('/auth/login') ||
    endpointUrl.includes('/auth/refresh') ||
    endpointUrl.includes('/auth/register') ||
    endpointUrl.includes('/auth/forgot-password') ||
    endpointUrl.includes('/auth/reset-password');

  if (result.error && result.error.status === 401 && !isAuthEndpoint) {
    // Attempt token refresh using HTTP-only cookie
    const refreshResult = await rawBaseQuery(
      {
        url: '/auth/refresh',
        method: 'POST',
      },
      api,
      extraOptions
    );

    const refreshData = refreshResult.data as ApiResponse<{
      user: any;
      accessToken: string;
    }> | undefined;

    if (refreshData?.success && refreshData?.data?.accessToken) {
      // Store new access token in Redux & localStorage
      const { user, accessToken } = refreshData.data;
      if (typeof window !== 'undefined') {
        localStorage.setItem('veneta_access_token', accessToken);
      }

      const currentUser = (api.getState() as RootState).auth.user || user;
      if (currentUser) {
        api.dispatch(
          setCredentials({
            user: currentUser,
            accessToken,
          })
        );
      }

      // Retry original query with the refreshed token
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      // Refresh token is invalid or expired -> Log out cleanly
      api.dispatch(logOut());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: baseQueryWithReauth,
  refetchOnMountOrArgChange: true,
  refetchOnFocus: true,
  refetchOnReconnect: true,
  tagTypes: [
    'Auth',
    'User',
    'Venue',
    'Supplier',
    'Orders',
    'Invoices',
    'TeamMembers',
    'Settings',
    'Products',
    'ProductImports',
    'Statements',
    'Reviews',
    'CreditRequests',
    'CreditNotes',
    'Support',
    'OrderTemplates',
    'Favourites',
    'Documents',
    'DocumentAcceptances',
    'SubscriptionOffer',
  ],
  endpoints: () => ({}),
});
