'use client'

import { useEffect, useState } from 'react'
import { 
  REFERSION_SCRIPT_URL, 
  REFERSION_MERCHANT_ID, 
  REFERSION_TRACKING_PREFIX, 
  REFERSION_SESSION_TIMEOUT,
  ORDER_VALIDATION,
  DEFAULT_CURRENCY 
} from '@/lib/constants'

export interface OrderData {
  id: string
  total: number
  currency?: string
  customerEmail?: string
  customerName?: string
  products?: Array<{
    id: string
    name: string
    price: number
    quantity: number
  }>
}

export interface RefersionTrackingResult {
  success: boolean
  tracked: boolean
  error?: string
  duplicate?: boolean
}

/**
 * Premium Refersion affiliate tracking hook with comprehensive error handling
 * Prevents duplicate conversions and validates order data
 */
export function useRefersionTracking() {
  const [isScriptLoaded, setIsScriptLoaded] = useState(false)
  const [trackingHistory, setTrackingHistory] = useState<Set<string>>(new Set())

  useEffect(() => {
    // Check if Refersion script is loaded
    const checkScriptLoaded = () => {
      if (typeof window !== 'undefined' && (window as any)._refersion) {
        setIsScriptLoaded(true)
      } else {
        // Retry after a delay
        setTimeout(checkScriptLoaded, 500)
      }
    }

    checkScriptLoaded()
  }, [])

  /**
   * Validates order data before sending to Refersion
   */
  const validateOrderData = (order: OrderData): string | null => {
    if (!order.id || typeof order.id !== 'string') {
      return 'Order ID is required and must be a string'
    }

    if (!order.total || typeof order.total !== 'number' || order.total <= 0) {
      return 'Order total is required and must be a positive number'
    }

    if (order.total < ORDER_VALIDATION.minAmount || order.total > ORDER_VALIDATION.maxAmount) {
      return `Order total must be between ${ORDER_VALIDATION.minAmount} and ${ORDER_VALIDATION.maxAmount}`
    }

    const currency = order.currency || DEFAULT_CURRENCY
    if (!ORDER_VALIDATION.validCurrencies.includes(currency as any)) {
      return `Invalid currency. Supported currencies: ${ORDER_VALIDATION.validCurrencies.join(', ')}`
    }

    return null
  }

  /**
   * Checks if conversion was already tracked for this order
   */
  const isDuplicateConversion = (orderId: string): boolean => {
    if (typeof window === 'undefined') return false

    const sessionKey = `${REFERSION_TRACKING_PREFIX}${orderId}`
    const trackedTime = sessionStorage.getItem(sessionKey)
    
    if (trackedTime) {
      const timeDiff = Date.now() - parseInt(trackedTime)
      if (timeDiff < REFERSION_SESSION_TIMEOUT) {
        return true
      } else {
        // Session expired, remove old entry
        sessionStorage.removeItem(sessionKey)
      }
    }

    return false
  }

  /**
   * Marks conversion as tracked in sessionStorage
   */
  const markConversionTracked = (orderId: string): void => {
    if (typeof window === 'undefined') return

    const sessionKey = `${REFERSION_TRACKING_PREFIX}${orderId}`
    sessionStorage.setItem(sessionKey, Date.now().toString())
    setTrackingHistory(prev => new Set([...prev, orderId]))
  }

  /**
   * Tracks conversion with Refersion
   */
  const trackConversion = async (order: OrderData): Promise<RefersionTrackingResult> => {
    try {
      // Validate order data
      const validationError = validateOrderData(order)
      if (validationError) {
        return {
          success: false,
          tracked: false,
          error: validationError
        }
      }

      // Check for duplicate conversion
      if (isDuplicateConversion(order.id)) {
        console.log(`[Refersion] Duplicate conversion prevented for order ${order.id}`)
        return {
          success: true,
          tracked: false,
          duplicate: true
        }
      }

      // Check if Refersion script is loaded
      if (!isScriptLoaded) {
        return {
          success: false,
          tracked: false,
          error: 'Refersion script is not loaded'
        }
      }

      // Check merchant ID
      if (!REFERSION_MERCHANT_ID) {
        return {
          success: false,
          tracked: false,
          error: 'Refersion merchant ID is not configured'
        }
      }

      // Prepare conversion data
      const conversionData = {
        order_id: order.id,
        order_amount: order.total.toFixed(2),
        currency: order.currency || DEFAULT_CURRENCY,
        customer_email: order.customerEmail,
        customer_name: order.customerName,
        // Optional: Add product data if available
        ...(order.products && order.products.length > 0 && {
          products: order.products.map(product => ({
            sku: product.id,
            name: product.name,
            price: product.price.toFixed(2),
            quantity: product.quantity
          }))
        })
      }

      // Track conversion with Refersion
      const refersion = (window as any)._refersion
      if (refersion && refersion.conversion) {
        await refersion.conversion(conversionData)
        
        // Mark as tracked to prevent duplicates
        markConversionTracked(order.id)
        
        console.log(`[Refersion] Conversion tracked successfully for order ${order.id}`, conversionData)
        
        return {
          success: true,
          tracked: true
        }
      } else {
        return {
          success: false,
          tracked: false,
          error: 'Refersion conversion method not available'
        }
      }

    } catch (error) {
      console.error('[Refersion] Error tracking conversion:', error)
      return {
        success: false,
        tracked: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }
    }
  }

  /**
   * Server-side fallback tracking (optional)
   */
  const trackConversionServerSide = async (order: OrderData): Promise<RefersionTrackingResult> => {
    try {
      const response = await fetch('/api/refersion/conversion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(order),
      })

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`)
      }

      const result = await response.json()
      
      if (result.success) {
        markConversionTracked(order.id)
      }

      return result
    } catch (error) {
      console.error('[Refersion] Server-side tracking failed:', error)
      return {
        success: false,
        tracked: false,
        error: error instanceof Error ? error.message : 'Server-side tracking failed'
      }
    }
  }

  /**
   * Comprehensive tracking with fallback
   */
  const trackConversionWithFallback = async (order: OrderData): Promise<RefersionTrackingResult> => {
    // Try client-side tracking first
    const clientResult = await trackConversion(order)
    
    if (clientResult.success && clientResult.tracked) {
      return clientResult
    }

    // Fall back to server-side tracking if client-side fails
    console.log('[Refersion] Client-side tracking failed, trying server-side fallback')
    const serverResult = await trackConversionServerSide(order)
    
    return serverResult
  }

  return {
    isScriptLoaded,
    trackingHistory: Array.from(trackingHistory),
    trackConversion,
    trackConversionServerSide,
    trackConversionWithFallback,
    isDuplicateConversion,
    validateOrderData
  }
}
