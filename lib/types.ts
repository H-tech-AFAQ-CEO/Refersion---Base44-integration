/**
 * TypeScript types for Refersion affiliate tracking integration
 */

/**
 * Order data structure for conversion tracking
 */
export interface OrderData {
  orderId: string;
  totalAmount: number;
  currency: string;
  customerEmail?: string;
  itemCount?: number;
  items?: OrderItem[];
}

/**
 * Individual order item details
 */
export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

/**
 * Refersion conversion response from API
 */
export interface RefersionConversionResponse {
  success: boolean;
  message?: string;
  error?: string;
  conversionId?: string;
  timestamp?: string;
  isDuplicate?: boolean;
}

/**
 * Refersion global window object type
 */
export interface RefersionWindow {
  refersion?: {
    track: {
      conversion: (conversionData: RefersionConversionData) => void;
    };
  };
}

/**
 * Data structure passed to Refersion.track.conversion()
 */
export interface RefersionConversionData {
  transaction_id: string;
  amount: number;
  currency?: string;
  [key: string]: any;
}

/**
 * Hook return type for useRefersionTracking
 */
export interface UseRefersionTrackingReturn {
  isLoaded: boolean;
  isTracked: boolean;
  fireConversion: (orderData: OrderData) => Promise<boolean>;
  error: Error | null;
}
