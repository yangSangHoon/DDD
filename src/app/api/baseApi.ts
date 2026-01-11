import {
  createApi,
  fetchBaseQuery,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { env } from '../../config';
import type { RootState } from '../store';
import { updateTokens, logout } from '../store/slices/authSlice';

// Custom base query with auth header
const baseQuery = fetchBaseQuery({
  baseUrl: env.API_BASE_URL,
  timeout: env.API_TIMEOUT,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    headers.set('Content-Type', 'application/json');
    return headers;
  },
});

// Base query with re-auth logic
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  // Handle 401 Unauthorized - Token refresh logic
  if (result.error && result.error.status === 401) {
    const state = api.getState() as RootState;
    const refreshToken = state.auth.refreshToken;

    if (refreshToken) {
      // Try to refresh the token
      const refreshResult = await baseQuery(
        {
          url: '/auth/refresh',
          method: 'POST',
          body: { refreshToken },
        },
        api,
        extraOptions,
      );

      if (refreshResult.data) {
        const { accessToken, refreshToken: newRefreshToken } =
          refreshResult.data as {
            accessToken: string;
            refreshToken: string;
          };

        // 분리형: 명시적으로 action import해서 dispatch
        api.dispatch(updateTokens({ accessToken, refreshToken: newRefreshToken }));

        // Retry the original query
        result = await baseQuery(args, api, extraOptions);
      } else {
        api.dispatch(logout());
      }
    } else {
      api.dispatch(logout());
    }
  }

  return result;
};

// Base API - all feature APIs will inject endpoints into this
// tagTypes는 tags.ts의 API_TAGS와 동일하게 유지
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['User', 'Auth', 'Post', 'Comment', 'Notification'],
  endpoints: () => ({}),
});
