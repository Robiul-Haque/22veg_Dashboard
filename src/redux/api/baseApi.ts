import { createApi, fetchBaseQuery, type BaseQueryFn, type BaseQueryApi, type FetchArgs, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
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
      state.auth?.token;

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

interface RefreshedSession {
  accessToken: string;
  user: any;
}

let refreshPromise: Promise<RefreshedSession | null> | null = null;
let isRefreshing = false;

/**
 * Gets a new access token with the http-only refresh cookie.
 * - Runs only one refresh request at a time inside this tab, so parallel 401
 *   responses cannot rotate the same refresh token twice and log the user out.
 * - Uses the browser Web Locks API to avoid two tabs rotating the token together.
 * - Ensures that if the refresh + retry still yields 401, the user is logged out.
 */
async function requestRefreshedSession(
  api: BaseQueryApi,
  extraOptions: Parameters<typeof rawBaseQuery>[2]
): Promise<RefreshedSession | null> {
  // If a refresh is already in progress, wait for it instead of starting a new one.
  if (isRefreshing) {
    return refreshPromise || Promise.resolve(null);
  }

  if (!refreshPromise) {
    refreshPromise = (async () => {
      isRefreshing = true;
      try {
        const sendRefresh = async (): Promise<RefreshedSession | null> => {
          const refreshResult = await rawBaseQuery(
            { url: '/auth/refresh', method: 'POST' },
            api,
            extraOptions
          );
          const refreshData = refreshResult.data as ApiResponse<{
            user: any;
            accessToken: string;
          }> | undefined;

          if (refreshData?.success && refreshData?.data?.accessToken) {
            return {
              accessToken: refreshData.data.accessToken,
              user: refreshData.data.user,
            };
          }
          return null;
        };

        const locks =
          typeof navigator !== 'undefined'
            ? (navigator as Navigator & { locks?: LockManager }).locks
            : undefined;
        if (locks?.request) {
          return locks.request('veneta-token-refresh', sendRefresh);
        }
        return sendRefresh();
      } catch {
        return null;
      } finally {
        isRefreshing = false;
        // Only reset if we're not already in a new refresh cycle.
        if (!isRefreshing) {
          refreshPromise = null;
        }
      }
    })()
      .catch(() => null)
      .finally(() => {
        // Only reset if we're not already in a new refresh cycle.
        if (!isRefreshing) {
          refreshPromise = null;
        }
      });
  }
  return refreshPromise;
}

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
    endpointUrl.includes('/auth/logout') ||
    endpointUrl.includes('/auth/refresh') ||
    endpointUrl.includes('/auth/register') ||
    endpointUrl.includes('/auth/forgot-password') ||
    endpointUrl.includes('/auth/reset-password');

  if (result.error && result.error.status === 401 && !isAuthEndpoint) {
    // Attempt token refresh using the HTTP-only refresh cookie.
    // Guard: skip if already refreshing to avoid duplicate refresh loops.
    if (!isRefreshing) {
      const refreshed = await requestRefreshedSession(api, extraOptions);

      if (refreshed) {
        const { accessToken, user } = refreshed;
        const currentUser = (api.getState() as RootState).auth.user || user;
        if (currentUser) {
          // Updates Redux, the persisted auth state, and localStorage together
          api.dispatch(
            setCredentials({
              user: currentUser,
              accessToken,
            })
          );
        }

        // Retry original query with the refreshed token
        result = await rawBaseQuery(args, api, extraOptions);
      }
    }

    // If we reach here without a successful refresh (or the retry still 401),
    // the refresh token is invalid or expired – log out cleanly
    if (result.error?.status === 401) {
      api.dispatch(logOut());
      api.dispatch(baseApi.util.resetApiState());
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