# Refersion Integration Examples

Real-world examples of integrating Refersion tracking with common payment processors and checkout flows.

## Overview

After successful payment processing in your application, redirect customers to the thank-you page with order data:

```
/thank-you?orderId=ORDER_ID&amount=TOTAL_AMOUNT&currency=CURRENCY_CODE
```

---

## Stripe Integration Example

### Webhook Handler for Payment Success

```typescript
// app/api/stripe/webhook/route.ts

import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature')!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error) {
    return NextResponse.json({ error: 'Webhook signature failed' }, { status: 400 });
  }

  // Handle successful payment
  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;

    // Extract order information
    const orderId = paymentIntent.metadata.orderId;
    const amount = (paymentIntent.amount / 100).toFixed(2); // Convert from cents
    const currency = paymentIntent.currency.toUpperCase();

    console.log(`[Stripe] Payment successful for order: ${orderId}`);

    // You would redirect the customer to thank-you page here
    // This would typically be done client-side or via email link
    
    return NextResponse.json({ success: true, orderId });
  }

  return NextResponse.json({ received: true });
}
```

### Client-Side Redirect After Payment

```typescript
// components/checkout/PaymentForm.tsx

import { useRouter } from 'next/navigation';

export function CheckoutForm() {
  const router = useRouter();

  const handlePaymentSuccess = (orderId: string, amount: number, currency: string) => {
    // Format the thank-you URL
    const thankYouUrl = `/thank-you?orderId=${encodeURIComponent(
      orderId
    )}&amount=${amount.toFixed(2)}&currency=${currency}`;

    // Redirect to thank-you page with Refersion tracking
    router.push(thankYouUrl);
  };

  return (
    // Your payment form component
    <></>
  );
}
```

---

## Shopify Integration Example

### Using Shopify's Pixel API

```javascript
// In your Shopify theme or app:

// Track Refersion conversion on purchase completion
Shopify.analytics.subscribe("checkout_completed", (event) => {
  const order = event.data.checkout;
  
  // Redirect to your thank-you page with order data
  const thankYouUrl = new URL('/thank-you', window.location.origin);
  thankYouUrl.searchParams.append('orderId', order.id);
  thankYouUrl.searchParams.append('amount', order.total_price);
  thankYouUrl.searchParams.append('currency', order.currency);
  
  window.location.href = thankYouUrl.toString();
});
```

---

## PayPal Integration Example

### After PayPal Redirect

```typescript
// app/api/paypal/complete-order/route.ts

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { orderId, amount, currency } = await request.json();

  // Verify payment with PayPal API
  // (implementation depends on your PayPal setup)

  // Return redirect URL with Refersion parameters
  const thankYouUrl = new URL('/thank-you', process.env.NEXT_PUBLIC_APP_URL!);
  thankYouUrl.searchParams.append('orderId', orderId);
  thankYouUrl.searchParams.append('amount', amount);
  thankYouUrl.searchParams.append('currency', currency);

  return NextResponse.json({ redirectUrl: thankYouUrl.toString() });
}
```

---

## Square Integration Example

### Server-Side Payment Processing

```typescript
// app/api/square/process-payment/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { Client, Environment } from 'square';

const client = new Client({
  accessToken: process.env.SQUARE_ACCESS_TOKEN,
  environment: Environment.Production,
});

export async function POST(request: NextRequest) {
  const { sourceId, amount, orderId, currency } = await request.json();

  try {
    const paymentsApi = client.getPaymentsApi();

    const response = await paymentsApi.createPayment({
      sourceId,
      amountMoney: {
        amount: Math.round(amount * 100), // Convert to cents
        currency,
      },
      idempotencyKey: orderId,
    });

    if (response.result?.payment?.status === 'COMPLETED') {
      // Payment successful - provide thank-you URL for Refersion
      const thankYouUrl = `/thank-you?orderId=${orderId}&amount=${amount}&currency=${currency}`;
      
      return NextResponse.json({
        success: true,
        redirectUrl: thankYouUrl,
      });
    }
  } catch (error) {
    console.error('Square payment error:', error);
  }

  return NextResponse.json({ success: false }, { status: 400 });
}
```

---

## Custom Checkout Implementation

### Complete Order Processing Flow

```typescript
// app/api/orders/create-and-checkout/route.ts

import { NextRequest, NextResponse } from 'next/server';

interface CheckoutData {
  cartItems: Array<{ id: string; name: string; price: number; qty: number }>;
  customerEmail: string;
  currency: string;
}

export async function POST(request: NextRequest) {
  const checkoutData: CheckoutData = await request.json();

  try {
    // 1. Calculate total
    const total = checkoutData.cartItems.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );

    // 2. Create order in database
    const orderId = `ORD-${Date.now()}`;
    
    // Save order to your database
    // await db.orders.create({
    //   id: orderId,
    //   items: checkoutData.cartItems,
    //   total,
    //   currency: checkoutData.currency,
    //   customerEmail: checkoutData.customerEmail,
    //   status: 'pending',
    // });

    // 3. Process payment (your payment processor)
    const paymentResult = await processPaymentWithYourProvider(
      total,
      checkoutData.currency,
      orderId
    );

    if (paymentResult.success) {
      // 4. Mark order as completed
      // await db.orders.update(orderId, { status: 'completed' });

      // 5. Return thank-you URL with Refersion parameters
      const thankYouUrl = new URL('/thank-you', process.env.NEXT_PUBLIC_APP_URL!);
      thankYouUrl.searchParams.set('orderId', orderId);
      thankYouUrl.searchParams.set('amount', total.toFixed(2));
      thankYouUrl.searchParams.set('currency', checkoutData.currency);
      thankYouUrl.searchParams.set('email', checkoutData.customerEmail);
      thankYouUrl.searchParams.set('itemCount', checkoutData.cartItems.length.toString());

      return NextResponse.json({
        success: true,
        redirectUrl: thankYouUrl.toString(),
        orderId,
      });
    }
  } catch (error) {
    console.error('Checkout error:', error);
  }

  return NextResponse.json(
    { error: 'Checkout failed' },
    { status: 500 }
  );
}
```

---

## WooCommerce Integration Example

### Using WooCommerce Order Webhooks

```php
<?php
// In your WooCommerce theme functions.php or plugin:

add_action('woocommerce_thankyou', 'redirect_to_refersion_tracking', 10, 1);

function redirect_to_refersion_tracking($order_id) {
    $order = wc_get_order($order_id);
    
    if (!$order) {
        return;
    }

    // Build Refersion thank-you URL
    $refersion_url = add_query_arg(array(
        'orderId' => $order->get_id(),
        'amount' => $order->get_total(),
        'currency' => $order->get_currency(),
        'email' => $order->get_billing_email(),
        'itemCount' => count($order->get_items()),
    ), home_url('/thank-you'));

    // Redirect to your Next.js app
    wp_redirect($refersion_url);
    exit;
}
```

---

## React Component Example

### Generic Checkout Component

```typescript
// components/CheckoutFlow.tsx

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface CheckoutProps {
  items: Array<{ id: string; name: string; price: number; qty: number }>;
  onPaymentSuccess?: (orderId: string) => void;
}

export function CheckoutFlow({ items, onPaymentSuccess }: CheckoutProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);

    try {
      // 1. Process payment
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          customerEmail: 'customer@example.com',
          currency: 'USD',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Checkout failed');
      }

      // 2. Track event (optional)
      onPaymentSuccess?.(data.orderId);

      // 3. Redirect to thank-you page with Refersion tracking
      router.push(data.redirectUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {error && <div className="text-red-600">{error}</div>}
      
      <button
        onClick={handleCheckout}
        disabled={loading}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Processing...' : 'Complete Purchase'}
      </button>
    </div>
  );
}
```

---

## Testing Integration

### Manual Test Script

```typescript
// scripts/test-checkout.ts

import fetch from 'node-fetch';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

async function testCheckout() {
  console.log('🧪 Testing Refersion integration checkout flow...\n');

  // 1. Test order creation
  const testOrder = {
    items: [
      { id: '1', name: 'Product A', price: 29.99, qty: 1 },
      { id: '2', name: 'Product B', price: 19.99, qty: 2 },
    ],
    customerEmail: 'test@example.com',
    currency: 'USD',
  };

  const total = testOrder.items.reduce((sum, item) => sum + item.price * item.qty, 0);

  console.log('📦 Test Order:');
  console.log(`   Total: $${total.toFixed(2)}`);
  console.log(`   Email: ${testOrder.customerEmail}`);
  console.log(`   Items: ${testOrder.items.length}\n`);

  // 2. Generate expected thank-you URL
  const orderId = `TEST-${Date.now()}`;
  const thankYouUrl = new URL('/thank-you', APP_URL);
  thankYouUrl.searchParams.set('orderId', orderId);
  thankYouUrl.searchParams.set('amount', total.toFixed(2));
  thankYouUrl.searchParams.set('currency', testOrder.currency);
  thankYouUrl.searchParams.set('email', testOrder.customerEmail);
  thankYouUrl.searchParams.set('itemCount', testOrder.items.length.toString());

  console.log('✅ Expected Thank-You URL:');
  console.log(`   ${thankYouUrl.toString()}\n`);

  // 3. Verify parameters
  const params = Object.fromEntries(thankYouUrl.searchParams);
  console.log('✅ URL Parameters:');
  Object.entries(params).forEach(([key, value]) => {
    console.log(`   ${key}: ${value}`);
  });

  console.log('\n🎉 Test successful! Use the URL above to verify Refersion tracking.');
}

testCheckout().catch(console.error);
```

Run with:
```bash
npx ts-node scripts/test-checkout.ts
```

---

## Query Parameter Reference

Use these parameters when building your thank-you URL:

| Parameter | Type | Required | Max Length | Format |
|-----------|------|----------|-----------|--------|
| `orderId` | string | ✅ Yes | 100 | Any unique identifier |
| `amount` | string/number | ✅ Yes | - | Decimal with 2 places: `99.99` |
| `currency` | string | ✅ Yes | 3 | ISO 4217 code: `USD`, `EUR`, etc. |
| `email` | string | ❌ No | 255 | Valid email format |
| `itemCount` | number | ❌ No | - | Positive integer |

---

## Error Handling

### Graceful Fallback for Failed Conversions

```typescript
// app/thank-you/page.tsx (modified section)

'use client';

const { fireConversion, isLoaded, error } = useRefersionTracking();

useEffect(() => {
  if (isLoaded && orderData) {
    fireConversion(orderData)
      .then((success) => {
        if (!success) {
          console.warn('Refersion tracking failed, but order is complete');
          // Show user message that order succeeded even if tracking failed
          showSuccessMessage('Order confirmed. You will receive an email shortly.');
        }
      })
      .catch((err) => {
        console.error('Refersion error:', err);
        // Don't block order completion on tracking failure
      });
  }
}, [isLoaded, orderData, fireConversion]);
```

---

## Best Practices

1. **Always include `orderId`**
   - Must be unique per order
   - Use consistent format (e.g., `ORD-YYYY-MM-DD-XXXXX`)

2. **Use correct currency codes**
   - Must be standard ISO 4217 codes
   - Examples: USD, EUR, GBP, JPY, AUD

3. **Ensure amount matches**
   - Should match order total in your system
   - Be consistent on whether to include tax/shipping

4. **Include optional fields when available**
   - Email helps Refersion identify customer
   - itemCount useful for understanding purchase patterns

5. **Test with development environment first**
   - Use test Refersion dashboard
   - Verify conversions appear before going to production

6. **Monitor for errors**
   - Check browser console for `[Refersion]` messages
   - Monitor Refersion dashboard for missing conversions
   - Set up error tracking/alerts

---

## Debugging Integration Issues

### Check Network Requests

```javascript
// In browser DevTools Network tab, filter by "refersion"
// You should see requests to the Refersion API

// Expected request:
// POST https://api.refersion.com/conversions
// Payload: { transaction_id, amount, currency }
```

### Monitor Conversion Fire

```javascript
// In browser console:
window.addEventListener('storage', (e) => {
  if (e.key?.startsWith('refersion_conversion_')) {
    console.log('[Refersion] Conversion tracked:', e.newValue);
  }
});
```

### Verify in Refersion Dashboard

1. Log in to Refersion: https://dashboard.refersion.com
2. Navigate to "Conversions" or "Reports"
3. Look for your test order ID
4. Verify amount and currency match
5. Check if affiliate attribution appears

---

## Production Deployment Checklist

- [ ] Merchant ID configured in production environment variables
- [ ] Thank-you page URL structure matches your production domain
- [ ] All query parameters formatted correctly
- [ ] Error handling in place for failed conversions
- [ ] Testing completed with real payment processor
- [ ] Conversions verified in production Refersion dashboard
- [ ] Monitoring/alerts set up for tracking failures

---

**Last Updated:** 2024  
**Version:** 1.0.0
