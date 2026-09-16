import { toast } from 'sonner';

/**
 * Extracts a concise, clean error message with HTTP status code when available.
 * Keeps toaster compact without huge bloated descriptions or duplicate technical noise.
 */
export function getErrorMessage(error: unknown, fallback = 'An unexpected error occurred'): string {
  if (!error) return fallback;

  if (typeof error === 'string') {
    return error.length > 85 ? error.slice(0, 82) + '...' : error;
  }

  const anyErr = error as any;

  // Extract HTTP status code if available
  const status =
    (typeof anyErr?.status === 'number' ? anyErr.status : null) ||
    (typeof anyErr?.statusCode === 'number' ? anyErr.statusCode : null) ||
    (typeof anyErr?.data?.statusCode === 'number' ? anyErr.data.statusCode : null);

  // Extract primary message
  let message =
    anyErr?.data?.message ||
    anyErr?.message ||
    (Array.isArray(anyErr?.data?.errors) && anyErr.data.errors[0]?.message) ||
    fallback;

  if (typeof message !== 'string') {
    message = fallback;
  }

  message = message.trim();
  if (message.length > 85) {
    message = message.slice(0, 82) + '...';
  }

  if (status) {
    return `[${status}] ${message}`;
  }

  return message;
}

/**
 * Standard industry toast error notification:
 * Shows in ONE place cleanly with short status code & concise message.
 */
export function showErrorToast(error: unknown, fallback = 'Action failed'): string {
  const formatted = getErrorMessage(error, fallback);
  toast.error(formatted, {
    duration: 4000,
  });
  return formatted;
}
