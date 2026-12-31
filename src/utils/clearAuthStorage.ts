const AUTH_LOCAL_STORAGE_KEYS = [
  'veneta_access_token',
  'veneta_user_role',
  'persist:auth',
];

/**
 * Clears all client-side authentication data and user session caches.
 * Safe to call on logout, refresh failure, or expired sessions.
 */
export function clearClientAuthData(): void {
  if (typeof window === 'undefined') return;
  try {
    for (const key of AUTH_LOCAL_STORAGE_KEYS) {
      localStorage.removeItem(key);
    }
    // Session storage holds user-specific data such as active venue carts.
    sessionStorage.clear();
  } catch {
    // Ignore storage access errors (for example private browsing restrictions).
  }
}
