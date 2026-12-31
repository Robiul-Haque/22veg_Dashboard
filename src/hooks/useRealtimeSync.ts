import { useEffect } from 'react';
import { config } from '../config/env';
import { useAppDispatch, useAppSelector } from '../redux/hook';
import { baseApi } from '../redux/api/baseApi';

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
    const token = accessToken || localStorage.getItem('veneta_access_token');
    if (!token) return;

    const apiBase = config.apiBaseUrl.replace(/\/$/, '');
    let es: EventSource | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let disposed = false;

    const connect = () => {
      if (disposed) return;
      const latestToken = accessToken || localStorage.getItem('veneta_access_token');
      if (!latestToken) return;

      es = new EventSource(`${apiBase}/events/stream?token=${encodeURIComponent(latestToken)}`);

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
          reconnectTimer = setTimeout(connect, 4000);
        }
      };
    };

    connect();

    return () => {
      disposed = true;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      es?.close();
    };
  }, [accessToken, dispatch]);
}
