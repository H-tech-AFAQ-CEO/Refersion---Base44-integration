/**
 * Premium server-side Refersion conversion tracking API route
 * Provides reliable backup tracking when client-side fails
 * 
 * Endpoint: POST /api/refersion/conversion
 * 
 * Features:
 * - Direct Refersion API integration
 * - Comprehensive validation and error handling
 * - Duplicate prevention with configurable time windows
 * - Audit trail logging
 * - Production-ready with proper error responses
 */

import { NextRequest, NextResponse } from 'next/server';
import { REFERSION_MERCHANT_ID, ORDER_VALIDATION, DEFAULT_CURRENCY } from '@/lib/constants';

/**
 * Type for request body
 */
export interface ConversionRequest {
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

export interface ConversionResponse {
  success: boolean
  tracked: boolean
  error?: string
  duplicate?: boolean
  conversionId?: string
}

/**
 * In-memory store for tracking conversions (for production, use database)
 * Key: orderId, Value: timestamp of last conversion
 * Note: This resets when the server restarts. For production, use a database.
 */
const conversionLog = new Map<string, number>();

/**
 * Validates order data before processing
 */
function validateOrderData(body: ConversionRequest): string | null {
  if (!body.id || typeof body.id !== 'string') {
    return 'Order ID is required and must be a string'
  }

  if (!body.total || typeof body.total !== 'number' || body.total <= 0) {
    return 'Order total is required and must be a positive number'
  }

  if (body.total < ORDER_VALIDATION.minAmount || body.total > ORDER_VALIDATION.maxAmount) {
    return `Order total must be between ${ORDER_VALIDATION.minAmount} and ${ORDER_VALIDATION.maxAmount}`
  }

  const currency = body.currency || DEFAULT_CURRENCY
  if (!ORDER_VALIDATION.validCurrencies.includes(currency as any)) {
    return `Invalid currency. Supported currencies: ${ORDER_VALIDATION.validCurrencies.join(', ')}`
  }

  return null
}

/**
 * Handle POST requests for conversion logging
 */
export async function POST(request: NextRequest): Promise<NextResponse<ConversionResponse>> {
  try {
    // Parse request body
    const body: ConversionRequest = await request.json();

    // Validate order data
    const validationError = validateOrderData(body);
    if (validationError) {
      return NextResponse.json({
        success: false,
        tracked: false,
        error: validationError
      }, { status: 400 });
    }

    // Check if Refersion merchant ID is configured
    if (!REFERSION_MERCHANT_ID) {
      return NextResponse.json({
        success: false,
        tracked: false,
        error: 'Refersion merchant ID is not configured'
      }, { status: 500 });
    }

    // Check for duplicate conversion (within 5 minutes)
    const lastConversionTime = conversionLog.get(body.id);
    const currentTime = Date.now();
    const DUPLICATE_WINDOW = 5 * 60 * 1000; // 5 minutes

    if (lastConversionTime && currentTime - lastConversionTime < DUPLICATE_WINDOW) {
      console.warn(
        `[Refersion API] Duplicate conversion attempt for order ${body.id}`
      );
      return NextResponse.json({
        success: true,
        tracked: false,
        duplicate: true,
        conversionId: `${body.id}_dup`,
      }, { status: 200 });
    }

    // Record conversion in memory log
    conversionLog.set(body.id, currentTime);

    // Prepare conversion data for Refersion API
    const conversionData = {
      merchant_id: REFERSION_MERCHANT_ID,
      order_id: body.id,
      order_amount: body.total.toFixed(2),
      currency: body.currency || DEFAULT_CURRENCY,
      customer_email: body.customerEmail,
      customer_name: body.customerName,
      // Add product data if available
      ...(body.products && body.products.length > 0 && {
        products: body.products.map(product => ({
          sku: product.id,
          name: product.name,
          price: product.price.toFixed(2),
          quantity: product.quantity
        }))
      }),
      // Add server timestamp
      timestamp: new Date().toISOString(),
      source: 'server-side-api'
    };

    // Send conversion to Refersion API
    const refersionResponse = await fetch('https://api.refersion.com/conversion', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Next.js-Premium-Ecommerce/1.0'
      },
      body: JSON.stringify(conversionData)
    });

    if (!refersionResponse.ok) {
      const errorText = await refersionResponse.text();
      console.error('[Refersion API] Error response:', errorText);
      
      return NextResponse.json({
        success: false,
        tracked: false,
        error: `Refersion API error: ${refersionResponse.status} ${refersionResponse.statusText}`
      }, { status: 500 });
    }

    const refersionResult = await refersionResponse.json();
    
    console.log('[Refersion API] Conversion tracked successfully:', {
      orderId: body.id,
      amount: body.total,
      currency: body.currency || DEFAULT_CURRENCY,
      refersionResponse: refersionResult
    });

    return NextResponse.json({
      success: true,
      tracked: true,
      conversionId: `${body.id}_${currentTime}`,
      data: refersionResult
    });

  } catch (error) {
    console.error('[Refersion API] Server-side tracking error:', error);
    
    return NextResponse.json({
      success: false,
      tracked: false,
      error: error instanceof Error ? error.message : 'Internal server error'
    }, { status: 500 });
  }
}

/**
 * Handle OPTIONS requests for CORS preflight
 */
export async function OPTIONS() {
  return NextResponse.json(
    {},
    {
      headers: {
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    }
  );
}
