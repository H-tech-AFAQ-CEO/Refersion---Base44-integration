/**
 * Refersion integration constants and configuration
 */

/**
 * Refersion script URL
 * This is the official Refersion tracking script from their CDN
 */
export const REFERSION_SCRIPT_URL = 'https://refersion.com/js/refersion.js';

/**
 * SessionStorage key prefix for tracking duplicate conversions
 * Format: refersion_conversion_<orderId>
 */
export const REFERSION_TRACKING_PREFIX = 'refersion_conversion_';

/**
 * Refersion merchant ID from environment variable
 * Must be set in .env.local as NEXT_PUBLIC_REFERSION_MERCHANT_ID
 */
export const REFERSION_MERCHANT_ID = process.env.NEXT_PUBLIC_REFERSION_MERCHANT_ID;

/**
 * Session timeout for conversion tracking (in milliseconds)
 * Default: 30 minutes - if session expires, same order can be tracked again
 */
export const REFERSION_SESSION_TIMEOUT = 30 * 60 * 1000;

/**
 * API route for server-side conversion logging (optional)
 */
export const REFERSION_API_ROUTE = '/api/refersion/conversion';

/**
 * Validation rules for order data
 */
export const ORDER_VALIDATION = {
  minAmount: 0.01,
  maxAmount: 999999.99,
  validCurrencies: ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'CNY', 'INR'],
} as const;

/**
 * Default currency if not specified
 */
export const DEFAULT_CURRENCY = 'USD';

/**
 * Configuration check - warn if merchant ID is missing
 */
if (typeof window !== 'undefined' && !REFERSION_MERCHANT_ID) {
  console.warn(
    '[Refersion] NEXT_PUBLIC_REFERSION_MERCHANT_ID is not set in environment variables'
  );
}
