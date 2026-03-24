# 🎯 Refersion Affiliate Tracking - Complete Implementation

Production-ready Refersion affiliate tracking for Next.js 13+ with the App Router.

## ✨ What's Included

This is a **complete, production-ready implementation** featuring:

✅ **Global Refersion Script Loading** via Next.js `<Script />` component  
✅ **Non-blocking Performance** - `afterInteractive` strategy  
✅ **Duplicate Prevention** - SessionStorage-based tracking  
✅ **Order Confirmation Page** - Template with Refersion integration  
✅ **TypeScript Support** - Full type safety  
✅ **Error Handling** - Comprehensive error management  
✅ **Optional Server API** - For audit trail and redundancy  
✅ **Test Page** - Interactive testing interface  
✅ **Complete Documentation** - Setup guide + examples  

---

## 🚀 Quick Start (3 minutes)

### 1. Get Merchant ID
Log in to [Refersion Dashboard](https://dashboard.refersion.com) → Settings → Copy Merchant ID

### 2. Set Environment Variable
Create `.env.local`:
```bash
NEXT_PUBLIC_REFERSION_MERCHANT_ID=your_merchant_id_here
```

### 3. Redirect After Purchase
After successful payment:
```
/thank-you?orderId=123&amount=99.99&currency=USD
```

**Done!** Your Refersion integration is active.

---

## 📁 Project Structure

```
app/
├── layout.tsx                    ← Refersion script loads here
├── page.tsx                      ← Home with integration guide
├── thank-you/
│   └── page.tsx                  ← Order confirmation + conversion tracking
├── test-refersion/
│   └── page.tsx                  ← Interactive test page
└── api/refersion/conversion/route.ts    ← Optional: Server-side logging

lib/
├── refersion.ts                  ← useRefersionTracking hook (main logic)
├── constants.ts                  ← Configuration constants
└── types.ts                      ← TypeScript interfaces

Documentation/
├── REFERSION_SETUP.md            ← Complete setup guide
├── REFERSION_CHECKLIST.md        ← Step-by-step checklist
├── INTEGRATION_EXAMPLES.md       ← Payment processor examples
└── README_REFERSION.md           ← This file
```

---

## 🎮 How It Works

### Conversion Tracking Flow

```
1. User completes purchase
   ↓
2. Payment processor confirms success
   ↓
3. Redirect to: /thank-you?orderId=123&amount=99.99&currency=USD
   ↓
4. useRefersionTracking hook fires conversion
   ↓
5. Refersion tracks conversion + attributes to affiliate
   ↓
6. SessionStorage prevents duplicate tracking
```

### Key Features

**Script Loading:**
- Loads Refersion CDN script globally in root layout
- `afterInteractive` strategy = non-blocking
- Window object check for safety
- Automatic error logging

**Conversion Tracking:**
- Extract order data from URL parameters
- Validate against min/max amounts and valid currencies
- Check SessionStorage for duplicate prevention
- Fire conversion via `window.refersion.track.conversion()`
- Optional server-side API logging

**Duplicate Prevention:**
- Primary: SessionStorage per order ID
- Backup: Server-side 5-minute window check
- Automatic session expiration (30 minutes default)
- Prevents double-counting affiliate commissions

---

## 🧪 Testing Your Integration

### Quick Test
1. Visit: http://localhost:3000/test-refersion
2. Click "Re-run Tests" → All should pass ✅
3. Simulate a purchase → Verify conversion fires
4. Check [Refersion Dashboard](https://dashboard.refersion.com) → Conversions tab

### Browser DevTools
1. Open DevTools Console (F12)
2. Look for `[Refersion]` messages
3. Should see: `[Refersion] Script loaded successfully`
4. On thank-you page: `[Refersion] Conversion tracked for order: ...`

### Verify in Refersion
1. Log into [Refersion Dashboard](https://dashboard.refersion.com)
2. Go to Conversions or Reports
3. Find your test order ID
4. Verify amount and currency match
5. Check affiliate attribution appears

---

## 📖 Documentation

### For Setup & Configuration
→ Read [REFERSION_SETUP.md](./REFERSION_SETUP.md)

**Covers:**
- Environment setup
- Duplicate prevention strategy
- Configuration tweaking
- Troubleshooting guide
- Best practices

### For Step-by-Step Implementation
→ Read [REFERSION_CHECKLIST.md](./REFERSION_CHECKLIST.md)

**Covers:**
- Setup phase checklist
- Testing procedures
- Production checklist
- Daily monitoring tasks
- File locations reference

### For Payment Processor Integration
→ Read [INTEGRATION_EXAMPLES.md](./INTEGRATION_EXAMPLES.md)

**Covers:**
- Stripe integration
- PayPal integration
- Square integration
- Shopify integration
- WooCommerce integration
- Custom checkout flow
- Error handling patterns

---

## 🔧 Configuration

### Adjust Duplicate Prevention Window

Edit `lib/constants.ts`:
```typescript
// Default: 30 minutes
export const REFERSION_SESSION_TIMEOUT = 30 * 60 * 1000;

// Change to 1 hour:
export const REFERSION_SESSION_TIMEOUT = 60 * 60 * 1000;
```

### Add Custom Currencies

Edit `lib/constants.ts`:
```typescript
export const ORDER_VALIDATION = {
  validCurrencies: ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'CNY', 'INR', 'YOUR_CURRENCY'],
};
```

### Use the Hook Anywhere

```typescript
'use client';

import { useRefersionTracking } from '@/lib/refersion';

export function MyComponent() {
  const { fireConversion, isLoaded } = useRefersionTracking();

  const handlePurchase = async (orderId: string, amount: number) => {
    const success = await fireConversion({
      orderId,
      totalAmount: amount,
      currency: 'USD',
    });

    if (success) console.log('✅ Tracked!');
  };

  return <button onClick={() => handlePurchase('ORD-123', 99.99)}>Buy</button>;
}
```

---

## 🛡️ Security & Best Practices

### Security
- ✅ Merchant ID is intentionally `NEXT_PUBLIC_` (required by Refersion)
- ✅ No sensitive data exposed
- ✅ Validate all order amounts server-side before charging
- ✅ Use HTTPS in production (required for Refersion)

### Performance
- ✅ Non-blocking script load (`afterInteractive`)
- ✅ Conversion tracking doesn't block user
- ✅ SessionStorage lookup is <1ms
- ✅ Zero external dependencies beyond Next.js

### Data Accuracy
- ✅ Use unique order IDs
- ✅ Pass exact transaction amounts
- ✅ Use standard currency codes (ISO 4217)
- ✅ Include customer email if available
- ✅ Verify in Refersion dashboard weekly

---

## ⚙️ API Reference

### useRefersionTracking Hook

```typescript
const { isLoaded, isTracked, fireConversion, error } = useRefersionTracking();
```

**Properties:**
- `isLoaded` (boolean): Script loaded and ready
- `isTracked` (boolean): Any conversion fired this session
- `fireConversion` (async fn): Fire a conversion
- `error` (Error | null): Last error

**fireConversion Parameters:**
```typescript
interface OrderData {
  orderId: string;              // Required: unique identifier
  totalAmount: number;          // Required: order total
  currency: string;             // Required: ISO 4217 code
  customerEmail?: string;       // Optional: customer email
  itemCount?: number;           // Optional: number of items
}
```

### Utility Functions

```typescript
import { isRefersionAvailable } from '@/lib/refersion';
import { getRefersionObject } from '@/lib/refersion';
import { clearRefersionTracking } from '@/lib/refersion';

isRefersionAvailable();      // Check if loaded
getRefersonObject();         // Get raw object
clearRefersionTracking();    // Clear test data
```

---

## 🚨 Troubleshooting

### Issue: Script Not Loading
**Solution:**
1. Check `.env.local` exists with `NEXT_PUBLIC_REFERSION_MERCHANT_ID`
2. Restart dev server
3. Check Network tab in DevTools for `refersion.js`
4. Verify Refersion CDN is accessible (no firewall/VPN issues)

### Issue: Conversion Not Firing
**Solution:**
1. Verify thank-you page has query parameters
2. Check console for `[Refersion]` error messages
3. Ensure `isLoaded` is true before firing
4. Test in incognito window (fresh session)

### Issue: Duplicates in Refersion
**Solution:**
1. Clear SessionStorage: `sessionStorage.clear()`
2. Use unique order IDs (no reusing IDs)
3. Test in private window
4. Increase timeout in constants if needed

### Issue: Data Not Matching
**Solution:**
1. Verify currency code is valid 3-letter code
2. Ensure amount format is correct (99.99, not $99.99)
3. Check Refersion dashboard for order details
4. Verify order ID matches what you sent

---

## 📊 Monitoring

### Daily (First Week)
- Check Refersion dashboard for conversions
- Verify amounts match your orders
- Look for unexpected duplicates
- Monitor error messages in console

### Weekly (Ongoing)
- Review conversion report in Refersion
- Check affiliate commission calculations
- Verify attribution is working
- Set up alerts for anomalies

### Monthly
- Analyze tracking success rate
- Compare tracked vs actual orders
- Review for patterns/issues
- Update documentation if needed

---

## 📞 Support

**Setup Issues:**
→ See [REFERSION_SETUP.md](./REFERSION_SETUP.md) "Troubleshooting" section

**Integration Issues:**
→ See [INTEGRATION_EXAMPLES.md](./INTEGRATION_EXAMPLES.md)

**Testing Issues:**
→ See [REFERSION_CHECKLIST.md](./REFERSION_CHECKLIST.md)

**General Refersion Help:**
→ Visit [Refersion Dashboard](https://dashboard.refersion.com)

---

## 📋 File Manifest

| File | Purpose | Status |
|------|---------|--------|
| `lib/types.ts` | TypeScript interfaces | ✓ Ready |
| `lib/constants.ts` | Configuration | ✓ Ready |
| `lib/refersion.ts` | Main hook | ✓ Ready |
| `app/layout.tsx` | Script loading | ✓ Ready |
| `app/thank-you/page.tsx` | Order confirmation | ✓ Ready |
| `app/test-refersion/page.tsx` | Test interface | ✓ Ready |
| `app/api/refersion/conversion/route.ts` | Server logging | ✓ Optional |
| `.env.local` | Configuration | ⚠️ Create |
| `.env.example` | Template | ✓ Ready |

---

## ✅ Production Checklist

Before deploying:

- [ ] Merchant ID in production env vars
- [ ] Test with real payment processor
- [ ] Conversions verified in Refersion dashboard
- [ ] No duplicate conversions appearing
- [ ] Error handling implemented
- [ ] Monitoring set up
- [ ] Team trained on troubleshooting
- [ ] Documentation reviewed

---

## 🎓 Learning Resources

- **Refersion Official:** https://refersion.com
- **Refersion Dashboard:** https://dashboard.refersion.com
- **Next.js Script:** https://nextjs.org/docs/app/api-reference/components/script
- **Next.js App Router:** https://nextjs.org/docs/app

---

## 📝 Version Info

- **Next.js:** 13+ (App Router)
- **React:** 18+
- **TypeScript:** 5+
- **Built:** 2024
- **Status:** Production Ready ✓

---

## 🎉 Ready to Go!

Your Refersion integration is complete and ready for production. 

**Next steps:**
1. Add your Merchant ID to `.env.local`
2. Integrate with your payment processor
3. Test using the test page: http://localhost:3000/test-refersion
4. Deploy and monitor conversions

**Questions?** Review the documentation files or check the Refersion dashboard.

---

**Happy tracking! 🚀**
