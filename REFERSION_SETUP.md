# Refersion Affiliate Tracking Integration - Complete Setup Guide

## Overview

This is a production-ready Refersion affiliate tracking implementation for Next.js 13+ using the App Router. It includes:

- ✅ Global Refersion script loading via Next.js `<Script />` component
- ✅ Non-blocking script load (afterInteractive strategy)
- ✅ Client-side conversion tracking on order confirmation page
- ✅ Duplicate conversion prevention using sessionStorage
- ✅ Full TypeScript support with proper typing
- ✅ Optional server-side API route for audit trail
- ✅ Comprehensive error handling and logging
- ✅ Production-ready best practices

---

## Quick Start

### 1. Get Your Refersion Merchant ID

1. Log in to your Refersion Dashboard: https://dashboard.refersion.com
2. Navigate to **Settings** → **Store Settings**
3. Find your **Merchant ID** (looks like: `ab1234cd5678ef90gh12ij34kl56mn78`)
4. Copy this ID - you'll need it in the next step

### 2. Set Environment Variable

Create or update `.env.local` in your project root:

```bash
NEXT_PUBLIC_REFERSION_MERCHANT_ID=your_merchant_id_here
```

Replace `your_merchant_id_here` with your actual Merchant ID from step 1.

**Important**: This variable must start with `NEXT_PUBLIC_` to be accessible in the browser (this is required for Refersion tracking).

### 3. Done! 🎉

The integration is now active. The Refersion script will:
- Load automatically on all pages
- Wait for Refersion tracking hook to be called
- Fire conversions on the thank-you page

---

## Project File Structure

```
your-next-app/
├── app/
│   ├── layout.tsx                          # Root layout with Refersion Script
│   ├── thank-you/
│   │   └── page.tsx                        # Order confirmation page
│   └── api/
│       └── refersion/
│           └── conversion/
│               └── route.ts                # Optional: Server-side conversion logging
├── lib/
│   ├── refersion.ts                        # useRefersionTracking hook & utilities
│   ├── constants.ts                        # Refersion configuration
│   └── types.ts                            # TypeScript interfaces
├── .env.local                              # Your Merchant ID (local only)
├── .env.example                            # Environment template (safe to commit)
└── REFERSION_SETUP.md                      # This file
```

---

## How It Works

### Script Loading Flow

```
1. Next.js app starts
   ↓
2. Root layout (app/layout.tsx) loads Refersion script
   ↓
3. Script loaded with strategy="afterInteractive" (non-blocking)
   ↓
4. Refersion global object becomes available on window
   ↓
5. User completes purchase and goes to /thank-you page
   ↓
6. Thank-you page component calls useRefersionTracking hook
   ↓
7. Hook detects Refersion is loaded and fires conversion
   ↓
8. Refersion tracks conversion and attributes to affiliate
```

### Conversion Firing Flow

```
Order URL: /thank-you?orderId=12345&amount=99.99&currency=USD
   ↓
useRefersionTracking hook extracts parameters
   ↓
Check: Is this a duplicate conversion? (sessionStorage)
   ↓
   ├─ YES → Skip and return early (prevent double-tracking)
   └─ NO → Continue
       ↓
   Fire Refersion conversion with:
   - transaction_id: 12345
   - amount: 99.99
   - currency: USD
       ↓
   Mark as tracked in sessionStorage
       ↓
   Optionally send to /api/refersion/conversion (server-side logging)
```

---

## Usage Examples

### Basic Thank-You Page Link

After a successful purchase, redirect users to:

```
/thank-you?orderId=ORDER_ID&amount=TOTAL_AMOUNT&currency=USD
```

**Example with real data:**

```javascript
// After payment processing
const orderId = 'ORD-2024-001';
const totalAmount = 99.99;
const currency = 'USD';

router.push(
  `/thank-you?orderId=${orderId}&amount=${totalAmount}&currency=${currency}`
);
```

### Using the Hook Directly

If you need to track conversions outside the thank-you page:

```tsx
'use client';

import { useRefersionTracking } from '@/lib/refersion';
import type { OrderData } from '@/lib/types';

export function PaymentConfirmation() {
  const { fireConversion, isLoaded, error } = useRefersionTracking();

  const handlePaymentSuccess = async (orderData: OrderData) => {
    const success = await fireConversion(orderData);
    
    if (success) {
      console.log('✅ Conversion tracked!');
    } else {
      console.error('❌ Conversion failed:', error);
    }
  };

  return (
    // Your component JSX
  );
}
```

### Order Data Structure

The `OrderData` interface supports:

```typescript
interface OrderData {
  orderId: string;              // Required: Unique order identifier
  totalAmount: number;          // Required: Order total (e.g., 99.99)
  currency: string;             // Required: 3-letter currency code (USD, EUR, etc.)
  customerEmail?: string;       // Optional: Customer email
  itemCount?: number;           // Optional: Number of items ordered
  items?: OrderItem[];          // Optional: Detailed item information
}
```

---

## URL Query Parameters for Thank-You Page

The thank-you page accepts these query parameters:

| Parameter | Required | Example | Description |
|-----------|----------|---------|-------------|
| `orderId` | ✅ Yes | `ORD-123` | Unique order identifier |
| `amount` | ✅ Yes | `99.99` | Order total amount |
| `currency` | ❌ No | `USD` | Currency code (default: USD) |
| `email` | ❌ No | `customer@example.com` | Customer email address |
| `itemCount` | ❌ No | `3` | Number of items in order |

---

## Duplicate Prevention

The integration uses multiple layers to prevent duplicate conversions:

### Layer 1: Client-Side SessionStorage (Primary)
- Each conversion is stored in `sessionStorage` as `refersion_conversion_<orderId>`
- If user reloads or revisits the page in the same session, duplicate is prevented
- Session expires automatically (30 minutes by default)

### Layer 2: Server-Side Validation (Optional)
- The optional API route `/api/refersion/conversion` also tracks conversions
- Server maintains a 5-minute window to detect duplicates
- Useful if user's session storage is cleared

### How to Test Duplicate Prevention:
1. Visit: `/thank-you?orderId=TEST-001&amount=50&currency=USD`
2. Conversion fires ✅
3. Reload the page → Duplicate is prevented ✅
4. Check browser console → Should see: "Conversion already tracked in this session"

---

## Testing & Verification

### 1. Local Testing (Development)

#### Check Script Load:
```javascript
// Open browser DevTools Console and run:
window.refersion?.track?.conversion
// Should return a function, not undefined
```

#### Verify Conversion Data:
```javascript
// In browser console, visit thank-you page, then run:
sessionStorage.getItem('refersion_conversion_ORDER-ID')
// Should return a timestamp if conversion was tracked
```

#### Test with Sample Order:
```javascript
// Visit this URL to test:
http://localhost:3000/thank-you?orderId=TEST-ORDER-001&amount=49.99&currency=USD

// Monitor in DevTools:
// 1. Network tab: Look for requests to Refersion API
// 2. Console tab: Look for "[Refersion]" log messages
// 3. Application tab: Check sessionStorage for tracking records
```

### 2. Production Verification (Refersion Dashboard)

1. **Log into Refersion Dashboard**: https://dashboard.refersion.com
2. **Navigate to "Conversions" Report**
3. **Look for your test orders**:
   - Check Order ID matches what you sent
   - Verify Amount is correct
   - Confirm Affiliate attribution appears
4. **Verify No Duplicates**: Same order should appear only once

### 3. Testing Duplicate Prevention

1. Fire a conversion: Visit `/thank-you?orderId=DUP-TEST&amount=99.99&currency=USD`
2. Wait for success message
3. Reload page → Should show "already tracked" warning
4. Open new browser tab (new session) → Should allow tracking again

### 4. Browser Console Monitoring

The integration logs detailed messages to help with debugging:

```
✅ Success messages:
[Refersion] Script loaded successfully
[Refersion] Conversion tracked for order: ORDER-123
[Refersion] Fire conversion: {...}

⚠️ Warning messages:
[Refersion] NEXT_PUBLIC_REFERSION_MERCHANT_ID is not set
[Refersion] Conversion already tracked in this session

❌ Error messages:
[Refersion] Validation failed: ...
[Refersion] Conversion tracking failed: ...
[Refersion] Script not loaded
```

---

## Advanced Configuration

### Change Duplicate Prevention Window

Edit `lib/constants.ts`:

```typescript
// Default: 30 minutes
export const REFERSION_SESSION_TIMEOUT = 30 * 60 * 1000;

// Change to 1 hour:
export const REFERSION_SESSION_TIMEOUT = 60 * 60 * 1000;
```

### Clear Tracking Records (Testing)

In browser console:

```javascript
import { clearRefersionTracking } from '@/lib/refersion';
clearRefersionTracking();
// All sessionStorage tracking records cleared
```

### Manual Conversion Firing

```typescript
import { useRefersionTracking } from '@/lib/refersion';

const { fireConversion } = useRefersionTracking();

await fireConversion({
  orderId: 'MANUAL-123',
  totalAmount: 199.99,
  currency: 'USD',
  customerEmail: 'customer@example.com',
});
```

---

## Troubleshooting

### Issue: "NEXT_PUBLIC_REFERSION_MERCHANT_ID is not set"

**Cause**: Environment variable not configured
**Solution**: 
1. Add to `.env.local`: `NEXT_PUBLIC_REFERSION_MERCHANT_ID=your_id`
2. Restart dev server
3. Verify with: `console.log(process.env.NEXT_PUBLIC_REFERSION_MERCHANT_ID)`

### Issue: Script loading fails (Network error)

**Cause**: Refersion CDN unreachable or merchant ID invalid
**Solution**:
1. Check internet connection
2. Verify Refersion status: https://status.refersion.com
3. Confirm Merchant ID is correct in .env.local
4. Check browser console for detailed error

### Issue: Conversion not appearing in Refersion Dashboard

**Potential causes & solutions**:

1. **Merchant ID mismatch**
   - Double-check ID in dashboard vs .env.local
   - Remove any extra spaces or quotes

2. **Conversion not firing**
   - Check browser console for errors
   - Verify `/thank-you` page is receiving order parameters
   - Ensure `isLoaded` is true before firing

3. **Duplicate prevention too strict**
   - Clear sessionStorage: `sessionStorage.clear()`
   - Test in private/incognito window
   - Increase `REFERSION_SESSION_TIMEOUT`

4. **Currency code invalid**
   - Use standard 3-letter codes: USD, EUR, GBP, CAD, etc.
   - Check `ORDER_VALIDATION.validCurrencies` in `lib/constants.ts`

5. **Amount format issue**
   - Ensure amount is a number, not string
   - Example: `amount=99.99` (not `"99.99"`)

### Issue: "Duplicate conversion detected" when it shouldn't be

**Cause**: Order ID collision or session storage persisting
**Solution**:
1. Use unique order IDs (add timestamp if needed)
2. Clear sessionStorage between tests
3. Test in private/incognito window
4. Check session timeout isn't too long

---

## Best Practices

### Security
- ✅ Merchant ID in `NEXT_PUBLIC_` prefix is intentional - it's meant to be public
- ✅ Never expose API keys in client-side code
- ✅ Validate order amounts on server-side before charging
- ✅ Use HTTPS in production (required for Refersion)

### Performance
- ✅ Script loads with `afterInteractive` strategy (non-blocking)
- ✅ Conversion tracking is fire-and-forget (doesn't block user)
- ✅ SessionStorage lookup is <1ms (very fast)
- ✅ No external dependencies beyond Next.js

### Data Accuracy
- ✅ Always use unique order IDs
- ✅ Pass exact amounts from your order system
- ✅ Use standard currency codes (ISO 4217)
- ✅ Include customer email if available
- ✅ Test with Refersion dashboard verification

### Monitoring
- ✅ Check Refersion dashboard weekly
- ✅ Monitor for duplicate conversions
- ✅ Set up Refersion alerts for anomalies
- ✅ Keep browser console open during testing

---

## API Reference

### useRefersionTracking Hook

```typescript
const { isLoaded, isTracked, fireConversion, error } = useRefersionTracking();
```

**Properties**:
- `isLoaded` (boolean): Whether Refersion script is loaded
- `isTracked` (boolean): Whether any conversion was fired in this session
- `fireConversion` (function): Async function to fire conversion
- `error` (Error | null): Last error that occurred

**Return value of fireConversion**:
- `true` if conversion was successfully tracked
- `false` if conversion failed or was duplicate

### Utility Functions

```typescript
// Check if Refersion is available
import { isRefersionAvailable } from '@/lib/refersion';
const available = isRefersionAvailable();

// Get Refersion object directly
import { getRefersionObject } from '@/lib/refersion';
const refersion = getRefersionObject();

// Clear all tracking records (testing only)
import { clearRefersionTracking } from '@/lib/refersion';
clearRefersionTracking();
```

---

## File Manifest

| File | Purpose | Edit? |
|------|---------|-------|
| `app/layout.tsx` | Root layout with Refersion Script | ⚠️ Modify if needed |
| `app/thank-you/page.tsx` | Order confirmation page | ✏️ Customize UI |
| `lib/refersion.ts` | Core hook and utilities | ⚠️ Don't modify unless needed |
| `lib/constants.ts` | Configuration constants | ✏️ Adjust settings |
| `lib/types.ts` | TypeScript interfaces | ⚠️ Don't modify |
| `app/api/refersion/conversion/route.ts` | Optional server-side logging | ✏️ Implement database logging |
| `.env.local` | Your Merchant ID (not committed) | ✏️ Add your ID here |
| `.env.example` | Template (safe to commit) | ⚠️ Don't modify |

---

## Support & Resources

- **Refersion Dashboard**: https://dashboard.refersion.com
- **Refersion Status**: https://status.refersion.com
- **Next.js Script Component**: https://nextjs.org/docs/app/api-reference/components/script
- **Report Issues**: Check browser console for "[Refersion]" messages

---

## Version Info

- **Next.js**: 13+ (App Router)
- **React**: 18+
- **TypeScript**: 5+
- **Implementation Date**: 2024
- **Last Updated**: 2024

---

## Migration from Other Tracking

If migrating from another tracking system:

1. Keep old system running (don't remove yet)
2. Deploy this Refersion integration
3. Test thoroughly with sample orders
4. Verify conversions in Refersion dashboard
5. Once confident, remove old tracking system

---

Done! Your Refersion integration is ready for production. 🚀
