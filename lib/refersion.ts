'use client';

/**
 * Refersion affiliate tracking utilities and hooks for Next.js
 * Handles conversion tracking with duplicate prevention and error handling
 */

import { useEffect, useState, useCallback } from 'react';
import type {
  OrderData,
  RefersionConversionData,
  RefersionWindow,
  UseRefersionTrackingReturn,
} from './types';
import {
  REFERSION_MERCHANT_ID,
  REFERSION_TRACKING_PREFIX,
  REFERSION_SESSION_TIMEOUT,
  REFERSION_API_ROUTE,
  ORDER_VALIDATION,
  DEFAULT_CURRENCY,
} from './constants';

/**
 * Hook for Refersion conversion tracking
 * Manages duplicate prevention, error handling, and conversion firing
 *
 * @returns Object containing tracking state and fireConversion function
 * @example
 * ```tsx
 * const { fireConversion, isLoaded } = useRefersionTracking();
 * useEffect(() => {
 *   if (isLoaded && orderData) {
 *     fireConversion(orderData);
 *   }
 * }, [isLoaded, orderData, fireConversion]);
 * ```
 */
export const useRefersionTracking = (): UseRefersionTrackingReturn => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isTracked, setIsTracked] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Wait for Refersion script to load
  useEffect(() => {
    const checkRefersionLoaded = () => {
      const refersionWindow = window as unknown as RefersionWindow;
      if (refersionWindow?.refersion?.track?.conversion) {
        setIsLoaded(true);
      }
    };

    // Check immediately
    checkRefersionLoaded();

    // Poll for script load (max 5 seconds)
    const interval = setInterval(checkRefersionLoaded, 100);
    const timeout = setTimeout(() => clearInterval(interval), 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  /**
   * Check if a conversion has already been tracked for this order
   * Uses sessionStorage to prevent duplicate tracking within same session
   */
  const isDuplicateConversion = useCallback((orderId: string): boolean => {
    if (typeof window === 'undefined') return false;

    const trackingKey = `${REFERSION_TRACKING_PREFIX}${orderId}`;
    const tracked = sessionStorage.getItem(trackingKey);

    if (tracked) {
      const trackedTime = parseInt(tracked, 10);
      const timeSinceTracked = Date.now() - trackedTime;

      // If within session timeout, it's a duplicate
      if (timeSinceTracked < REFERSION_SESSION_TIMEOUT) {
        console.warn(
          `[Refersion] Conversion for order ${orderId} already tracked in this session`
        );
        return true;
      }

      // Session expired, remove old record
      sessionStorage.removeItem(trackingKey);
    }

    return false;
  }, []);

  /**
   * Mark a conversion as tracked in sessionStorage
   */
  const markConversionTracked = useCallback((orderId: string): void => {
    if (typeof window === 'undefined') return;

    const trackingKey = `${REFERSION_TRACKING_PREFIX}${orderId}`;
    sessionStorage.setItem(trackingKey, Date.now().toString());
  }, []);

  /**
   * Validate order data before sending to Refersion
   */
  const validateOrderData = (orderData: OrderData): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];

    if (!orderData.orderId || orderData.orderId.trim() === '') {
      errors.push('Order ID is required');
    }

    if (typeof orderData.totalAmount !== 'number') {
      errors.push('Total amount must be a number');
    } else if (orderData.totalAmount < ORDER_VALIDATION.minAmount) {
      errors.push(`Total amount must be at least ${ORDER_VALIDATION.minAmount}`);
    } else if (orderData.totalAmount > ORDER_VALIDATION.maxAmount) {
      errors.push(`Total amount cannot exceed ${ORDER_VALIDATION.maxAmount}`);
    }

    const currency = orderData.currency || DEFAULT_CURRENCY;
    if (!ORDER_VALIDATION.validCurrencies.includes(currency)) {
      errors.push(
        `Currency must be one of: ${ORDER_VALIDATION.validCurrencies.join(', ')}`
      );
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  };

  /**
   * Fire Refersion conversion tracking
   * Handles duplicate prevention, validation, and error handling
   *
   * @param orderData Order information for conversion tracking
   * @returns Promise<boolean> - true if conversion was tracked, false otherwise
   */
  const fireConversion = useCallback(
    async (orderData: OrderData): Promise<boolean> => {
      try {
        // Validate input data
        const validation = validateOrderData(orderData);
        if (!validation.valid) {
          const errorMsg = `[Refersion] Validation failed: ${validation.errors.join(', ')}`;
          console.error(errorMsg);
          setError(new Error(validation.errors.join(', ')));
          return false;
        }

        // Check for duplicate tracking
        if (isDuplicateConversion(orderData.orderId)) {
          setError(new Error('Duplicate conversion detected'));
          return false;
        }

        // Ensure Refersion script is loaded
        if (!isLoaded) {
          throw new Error('Refersion script not loaded');
        }

        // Ensure merchant ID is configured
        if (!REFERSION_MERCHANT_ID) {
          throw new Error('NEXT_PUBLIC_REFERSION_MERCHANT_ID not configured');
        }

        // Prepare conversion data for Refersion
        const conversionData: RefersionConversionData = {
          transaction_id: orderData.orderId,
          amount: orderData.totalAmount,
          currency: orderData.currency || DEFAULT_CURRENCY,
        };

        // Add optional fields if provided
        if (orderData.customerEmail) {
          conversionData.customer_email = orderData.customerEmail;
        }
        if (orderData.itemCount) {
          conversionData.items = orderData.itemCount;
        }

        // Log conversion attempt (for debugging)
        console.log('[Refersion] Firing conversion:', conversionData);

        // Fire conversion via Refersion script
        const refersionWindow = window as unknown as RefersionWindow;
        if (!refersionWindow?.refersion?.track?.conversion) {
          throw new Error('Refersion conversion method not available');
        }

        refersionWindow.refersion.track.conversion(conversionData);

        // Mark as tracked
        markConversionTracked(orderData.orderId);
        setIsTracked(true);

        // Optionally send to API route for server-side logging
        if (typeof window !== 'undefined') {
          // Fire and forget - don't block on server-side logging
          fetch(REFERSION_API_ROUTE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderData,
              conversionData,
              timestamp: new Date().toISOString(),
            }),
          }).catch((err) => {
            console.warn('[Refersion] Server-side logging failed:', err);
          });
        }

        console.log(`[Refersion] Conversion tracked for order: ${orderData.orderId}`);
        return true;
      } catch (err) {
        const errorObj = err instanceof Error ? err : new Error(String(err));
        console.error('[Refersion] Conversion tracking failed:', errorObj);
        setError(errorObj);
        return false;
      }
    },
    [isLoaded, isDuplicateConversion, markConversionTracked]
  );

  return {
    isLoaded,
    isTracked,
    fireConversion,
    error,
  };
};

/**
 * Utility function to safely get Refersion object
 * Useful for direct access to Refersion API if needed
 */
export const getRefersionObject = () => {
  if (typeof window === 'undefined') return null;
  return (window as unknown as RefersionWindow).refersion || null;
};

/**
 * Utility function to check if Refersion is available
 */
export const isRefersionAvailable = (): boolean => {
  if (typeof window === 'undefined') return false;
  const refersionWindow = window as unknown as RefersionWindow;
  return Boolean(refersionWindow?.refersion?.track?.conversion);
};

/**
 * Utility function to clear all Refersion tracking records from sessionStorage
 * Useful for testing or resetting state
 */
export const clearRefersionTracking = (): void => {
  if (typeof window === 'undefined') return;

  const keys = Object.keys(sessionStorage);
  keys.forEach((key) => {
    if (key.startsWith(REFERSION_TRACKING_PREFIX)) {
      sessionStorage.removeItem(key);
    }
  });

  console.log('[Refersion] All tracking records cleared');
};
