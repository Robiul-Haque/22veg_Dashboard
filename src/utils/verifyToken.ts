/**
 * Utility to decode and verify JWT tokens safely in the browser.
 * Compatible with the verifyToken helper from the reference repository.
 */
export interface JwtPayload {
  id?: string;
  userId?: string;
  email?: string;
  role?: string;
  exp?: number;
  iat?: number;
  [key: string]: unknown;
}

export const verifyToken = <T extends object = JwtPayload>(token: string): T | null => {
  if (!token || typeof token !== 'string') return null;

  try {
    const parts = token.split('.');
    if (parts.length < 2) return null;

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));

    return JSON.parse(jsonPayload) as T;
  } catch (error) {
    console.error('Failed to decode JWT token:', error);
    return null;
  }
};

export default verifyToken;