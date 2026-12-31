import { useEffect } from "react";
import { config } from "../config/env";
import { useAppDispatch, useAppSelector } from "../redux/hook";
import { baseApi } from "../redux/api/baseApi";

const TOPIC_TAGS: Record<string, Array<Parameters<typeof baseApi.util.invalidateTags>[0][number]>> = {
  orders: ['Orders', 'Invoices', 'Statements', 'CreditRequests', 'CreditNotes'],
  disputes: ['CreditRequests', 'CreditNotes', 'Orders'],
  support: ['Support'],
  products: ['Products', 'ProductImports'],
  finance: ['Invoices', 'Statements', 'Orders', 'Settings'],
  clients: ['User', 'Venue', 'Supplier', 'Settings'],
  settings: ['Settings'],
};

export function useRealtimeSync(): void {
  const dispatch = useAppDispatch();
  const accessToken = useAppSelector((state) => state.auth?.accessToken);

  useEffect(() => {
    if (!accessToken) return;

    const apiBase = config.apiBaseUrl.replace(/\/$/, '');
    let es: EventSource | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let disposed = false;

    const connect = async () => {
      if (disposed) return;
      try {
        // Exchange the in-memory access token for a short-lived SSE ticket.
        // The access token is never placed in a URL.
        const ticketRes = await fetch(`${apiBase}/events/ticket`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${accessToken}` },
          credentials: 'include',
        });
        if (!ticketRes.ok) throw new Error(`SSE ticket request failed: ${ticketRes.status}`);
        const ticketJson = (await ticketRes.json()) as { data?: { ticket?: string } };
        const ticket = ticketJson?.data?.ticket;
        if (!ticket) throw new Error('Missing SSE ticket');
        if (disposed) return;

        es = new EventSource(`${apiBase}/events/stream?ticket=${encodeURIComponent(ticket)}`);

        es.addEventListener('update', (msg) => {
          try {
            const parsed = JSON.parse((msg as MessageEvent).data) as { topic?: string };
            const tags = (parsed.topic && TOPIC_TAGS[parsed.topic]) || ['Orders'];
            dispatch(baseApi.util.invalidateTags(tags));
          } catch {
            // Ignore malformed event
          }
        });

        es.onerror = () => {
          es?.close();
          es = null;
          if (!disposed) {
            reconnectTimer = setTimeout(() => {
              void connect();
            }, 4000);
          }
        };
      } catch {
        if (!disposed) {
          reconnectTimer = setTimeout(() => {
            void connect();
          }, 4000);
        }
      }
    };

    void connect();

    return () => {
      disposed = true;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      es?.close();
    };
  }, [accessToken, dispatch]);
}
