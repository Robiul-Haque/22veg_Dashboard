import { baseApi, type ApiResponse } from './baseApi';
import type {
  ManagedDocument,
  DocumentAudience,
  DocumentAcceptance,
} from '../../types/documents';

export const documentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPublicDocuments: builder.query<ApiResponse<ManagedDocument[]>, DocumentAudience | void>({
      query: (audience) => ({
        url: audience ? `/documents/public?audience=${audience}` : '/documents/public',
        method: 'GET',
      }),
      providesTags: [{ type: 'Documents', id: 'PUBLIC' }],
    }),
    getAvailableDocuments: builder.query<ApiResponse<ManagedDocument[]>, void>({
      query: () => ({ url: '/documents', method: 'GET' }),
      providesTags: [{ type: 'Documents', id: 'AVAILABLE' }],
    }),
    acceptManagedDocument: builder.mutation<ApiResponse<DocumentAcceptance>, { documentId: string }>({
      query: ({ documentId }) => ({ url: `/documents/${documentId}/accept`, method: 'POST' }),
      invalidatesTags: [{ type: 'DocumentAcceptances', id: 'LIST' }, { type: 'Documents', id: 'AVAILABLE' }],
    }),
    getDocumentAcceptances: builder.query<ApiResponse<DocumentAcceptance[]>, void>({
      query: () => ({ url: '/documents/acceptances', method: 'GET' }),
      providesTags: [{ type: 'DocumentAcceptances', id: 'LIST' }],
    }),
  }),
});

export const {
  useGetPublicDocumentsQuery,
  useGetAvailableDocumentsQuery,
  useAcceptManagedDocumentMutation,
  useGetDocumentAcceptancesQuery,
} = documentApi;
