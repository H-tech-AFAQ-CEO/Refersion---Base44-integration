'use client';

/**
 * Premium Order Confirmation / Thank-You Page
 * Displays comprehensive order summary with premium typography
 * and tracks conversion with Refersion affiliate system
 * 
 * Route: /thank-you?orderId=123&amount=99.99&currency=USD
 */

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Package, Truck, CreditCard, AlertCircle, Mail, Phone } from 'lucide-react';
import { useRefersionTracking } from '@/hooks/use-refersion-tracking';
import type { OrderData } from '@/hooks/use-refersion-tracking';

/**
 * Main thank-you page component
 */
function ThankYouContent() {
  const searchParams = useSearchParams();
  const { trackConversionWithFallback, isScriptLoaded } = useRefersionTracking();

  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [conversionStatus, setConversionStatus] = useState<'pending' | 'success' | 'error' | 'duplicate'>('pending');
  const [trackingResult, setTrackingResult] = useState<any>(null);
  const [isTracking, setIsTracking] = useState(false);

  /**
   * Extract order data from URL parameters and fire Refersion conversion
   */
  useEffect(() => {
    // Parse order data from URL parameters
    const orderId = searchParams.get('orderId');
    const amount = searchParams.get('amount');
    const currency = searchParams.get('currency') || 'USD';
    const customerEmail = searchParams.get('email');
    const itemCount = searchParams.get('itemCount');

    if (!orderId || !amount) {
      console.warn('[Order] Missing required order parameters');
      setConversionStatus('error');
      return;
    }

    const parsedOrderData: OrderData = {
      id: orderId,
      total: parseFloat(amount),
      currency,
      customerEmail: customerEmail || undefined,
      products: itemCount ? [{
        id: 'product-' + orderId,
        name: 'Order Items',
        price: parseFloat(amount) / (itemCount ? parseInt(itemCount, 10) : 1),
        quantity: itemCount ? parseInt(itemCount, 10) : 1
      }] : undefined
    };

    setOrderData(parsedOrderData);

    // Track conversion with premium Refersion implementation
    if (isScriptLoaded && orderData && !isTracking) {
      setIsTracking(true)
      trackConversionWithFallback(parsedOrderData)
        .then((result) => {
          setTrackingResult(result)
          if (result.success && result.tracked) {
            setConversionStatus('success')
          } else if (result.duplicate) {
            setConversionStatus('duplicate')
          } else {
            setConversionStatus('error')
          }
        })
        .catch(() => {
          setConversionStatus('error')
        })
        .finally(() => {
          setIsTracking(false)
        })
    }
  }, [isScriptLoaded, searchParams, trackConversionWithFallback, isTracking, orderData]);

  if (!orderData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount: number, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
            Thank You for Your Order!
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Your order has been successfully placed and is now being processed. 
            We've sent a confirmation email with all the details.
          </p>
        </div>

        {/* Order Details Card */}
        <Card className="mb-8 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Package className="w-6 h-6" />
              Order Details
            </CardTitle>
            <CardDescription>
              Order #{orderData.id} • Placed on {new Date().toLocaleDateString()}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Order Information</h3>
                <dl className="space-y-2">
                  <div className="flex justify-between">
                    <dt className="text-slate-600">Order Number:</dt>
                    <dd className="font-mono font-medium">{orderData.id}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600">Total Amount:</dt>
                    <dd className="font-semibold text-lg">
                      {formatCurrency(orderData.total, orderData.currency)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600">Payment Method:</dt>
                    <dd className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      Credit Card
                    </dd>
                  </div>
                </dl>
              </div>
              
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Shipping Information</h3>
                <dl className="space-y-2">
                  <div className="flex justify-between">
                    <dt className="text-slate-600">Estimated Delivery:</dt>
                    <dd className="font-medium">3-5 business days</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600">Shipping Method:</dt>
                    <dd className="flex items-center gap-2">
                      <Truck className="w-4 h-4" />
                      Standard Shipping
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {orderData.products && orderData.products.length > 0 && (
              <div className="mt-6 pt-6 border-t border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-4">Order Items</h3>
                <div className="space-y-3">
                  {orderData.products.map((product, index) => (
                    <div key={index} className="flex items-center justify-between py-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-slate-900">{product.name}</h4>
                        <p className="text-sm text-slate-600">SKU: {product.id}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{formatCurrency(product.price, orderData.currency)}</p>
                        <p className="text-sm text-slate-600">Qty: {product.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Premium Tracking Status */}
        <Card className="mb-8 shadow-lg border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Affiliate Tracking Status
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-2">
                  Conversion tracking status for affiliate attribution:
                </p>
                {isTracking && (
                  <Badge variant="secondary" className="mb-2">
                    Processing tracking...
                  </Badge>
                )}
                {trackingResult && (
                  <div className="space-y-2">
                    {trackingResult.success && trackingResult.tracked && (
                      <Badge variant="default" className="bg-green-100 text-green-800">
                        ✓ Conversion tracked successfully
                      </Badge>
                    )}
                    {trackingResult.duplicate && (
                      <Badge variant="outline" className="border-yellow-300 text-yellow-700">
                        ℹ️ Duplicate conversion prevented
                      </Badge>
                    )}
                    {trackingResult.error && (
                      <Badge variant="destructive">
                        ✗ Tracking failed: {trackingResult.error}
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button 
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
            onClick={() => window.location.href = '/orders'}
          >
            View Order History
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-3"
            onClick={() => window.location.href = '/products'}
          >
            Continue Shopping
          </Button>
        </div>

        {/* Customer Support */}
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-center">Need Help?</CardTitle>
            <CardDescription className="text-center">
              Our customer support team is here to assist you with any questions about your order.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-3">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Email Support</h3>
                <p className="text-sm text-slate-600 mb-3">Get help via email within 24 hours</p>
                <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                  support@premiumstore.com
                </Button>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-3">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Phone Support</h3>
                <p className="text-sm text-slate-600 mb-3">Available 24/7 for immediate assistance</p>
                <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                  1-800-PREMIUM
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

/**
 * Thank-you page with Suspense boundary for SearchParams
 */
export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      <ThankYouContent />
    </Suspense>
  );
}
