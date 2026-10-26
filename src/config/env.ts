/**
 * Centralized Application Environment Configuration
 */

const isProduction = import.meta.env.PROD;
const isDevelopment = import.meta.env.DEV;

// API Base URL from clean environment config
const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ||
  (isProduction ? '/api/v1' : 'http://localhost:4000/api/v1');

export const config = {
  env: isProduction ? 'production' : 'development',
  isProduction,
  isDevelopment,
  apiBaseUrl,
} as const;

export default config;
