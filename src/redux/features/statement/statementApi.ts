import { baseApi, type ApiResponse } from '../../api/baseApi';
import type { StatementData, StatementQueryParams } from '../../../types/statement';

export const statementApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStatements: builder.query<ApiResponse<StatementData>, StatementQueryParams | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params) {
          if (params.page) queryParams.append('page', params.page.toString());
          if (params.limit) queryParams.append('limit', params.limit.toString());
          if (params.fromMonth) queryParams.append('fromMonth', params.fromMonth);
          if (params.toMonth) queryParams.append('toMonth', params.toMonth);
        }

        const qs = queryParams.toString();
        return {
          url: `/statements${qs ? `?${qs}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: ['Statements'],
    }),
  }),
});

export const {
  useGetStatementsQuery,
  useLazyGetStatementsQuery,
} = statementApi;

export default statementApi;
