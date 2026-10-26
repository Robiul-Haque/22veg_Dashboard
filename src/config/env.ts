/**
 * Centralized Application Environment Configuration
 * 
 * Logic:
 * 1. Checks VITE_APP_ENV ('development' | 'production').
 * 2. If not explicitly set, falls back to Vite's built-in import.meta.env.PROD / DEV.
 * 3. Base URL dynamically selects VITE_DEV_API_BASE_URL or VITE_PROD_API_BASE_URL.
 * 4. A direct VITE_API_BASE_URL override is respected if supplied.
 */

const envMode = (import.meta.env.VITE_APP_ENV as string | undefined)?.toLowerCase() ||
  (import.meta.env.PROD ? 'production' : 'development');

const isProduction = envMode === 'production';
const isDevelopment = !isProduction;

// Resolved API Base URL based on environment
const devApiUrl = import.meta.env.VITE_DEV_API_BASE_URL || 'http://localhost:4000/api/v1';
const prodApiUrl = import.meta.env.VITE_PROD_API_BASE_URL || '/api/v1';

const directOverride = import.meta.env.VITE_API_BASE_URL;

export const config = {
  env: isProduction ? 'production' : 'development',
  isProduction,
  isDevelopment,
  apiBaseUrl: directOverride || (isProduction ? prodApiUrl : devApiUrl),
} as const;

export default config;
