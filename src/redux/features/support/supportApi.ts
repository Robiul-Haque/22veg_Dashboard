import { baseApi, type ApiResponse } from '../../api/baseApi';

export interface BackendSupportMessage {
  id: string;
  ticketId: string;
  sender: 'me' | 'support' | string;
  type: 'text' | 'file';
  message: string;
  fileName?: string | null;
  fileSize?: string | null;
  fileUrl?: string | null;
  delivered?: boolean;
  createdAt: string;
}

export interface BackendSupportTicket {
  id: string;
  title: string;
  category: string;
  status: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  messages?: BackendSupportMessage[];
}

export interface CreateTicketPayload {
  title: string;
  category?: string;
  description?: string;
}

export interface SendMessagePayload {
  ticketId: string;
  message: string;
}

export const supportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSupportTickets: builder.query<ApiResponse<BackendSupportTicket[]>, { search?: string } | void>({
      query: (params) => ({
        url: '/support/tickets',
        method: 'GET',
        params: params && params.search ? { search: params.search } : undefined,
      }),
      providesTags: ['Support'],
    }),

    createSupportTicket: builder.mutation<ApiResponse<BackendSupportTicket>, CreateTicketPayload>({
      query: (body) => ({
        url: '/support/tickets',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Support'],
    }),

    getTicketMessages: builder.query<ApiResponse<BackendSupportTicket>, string>({
      query: (ticketId) => ({
        url: `/support/tickets/${ticketId}/messages`,
        method: 'GET',
      }),
      providesTags: (_res, _err, id) => [{ type: 'Support', id }],
    }),

    sendTicketReply: builder.mutation<ApiResponse<BackendSupportMessage>, SendMessagePayload>({
      query: ({ ticketId, message }) => ({
        url: `/support/tickets/${ticketId}/messages`,
        method: 'POST',
        body: { message },
      }),
      invalidatesTags: (_res, _err, { ticketId }) => [{ type: 'Support', id: ticketId }, 'Support'],
    }),

    sendTicketFile: builder.mutation<ApiResponse<BackendSupportMessage>, { ticketId: string; formData: FormData }>({
      query: ({ ticketId, formData }) => ({
        url: `/support/tickets/${ticketId}/files`,
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: (_res, _err, { ticketId }) => [{ type: 'Support', id: ticketId }, 'Support'],
    }),
  }),
});

export const {
  useGetSupportTicketsQuery,
  useCreateSupportTicketMutation,
  useGetTicketMessagesQuery,
  useSendTicketReplyMutation,
  useSendTicketFileMutation,
} = supportApi;
