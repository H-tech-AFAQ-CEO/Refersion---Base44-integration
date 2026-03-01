# Refersion Integration Implementation Checklist

Quick reference for setting up and verifying your Refersion affiliate tracking.

## ✅ Setup Phase

- [ ] **Get Merchant ID**
  - [ ] Log into Refersion Dashboard: https://dashboard.refersion.com
  - [ ] Navigate to Settings → Store Settings
  - [ ] Copy your Merchant ID
  
- [ ] **Configure Environment**
  - [ ] Create/update `.env.local` file
  - [ ] Add: `NEXT_PUBLIC_REFERSION_MERCHANT_ID=your_id_here`
  - [ ] Restart Next.js dev server: `npm run dev`

- [ ] **Verify Files Created**
  - [ ] `lib/types.ts` ✓
  - [ ] `lib/constants.ts` ✓
  - [ ] `lib/refersion.ts` ✓
  - [ ] `app/layout.tsx` (updated) ✓
  - [ ] `app/thank-you/page.tsx` ✓
  - [ ] `app/api/refersion/conversion/route.ts` ✓
  - [ ] `.env.local` (created)
  - [ ] `.env.example` ✓

## 🧪 Testing Phase

### Local Browser Testing

- [ ] **Open Browser DevTools**
  - [ ] Press F12 to open DevTools
  - [ ] Click "Console" tab
  - [ ] Clear console (⊘ button)

- [ ] **Run System Tests**
  - [ ] Visit: http://localhost:3000/test-refersion
  - [ ] Click "Re-run Tests"
  - [ ] All 4 tests should show ✅ pass
  - [ ] Especially: "Refersion Script Available" must pass

- [ ] **Verify Script Load**
  - [ ] In browser console, paste: `window.refersion?.track?.conversion`
  - [ ] Should return a function (not undefined)
  - [ ] Look for "[Refersion] Script loaded" message in console

- [ ] **Test Conversion Tracking**
  - [ ] In test page, fill in Order ID (unique each time!)
  - [ ] Click "Simulate Purchase → Thank You Page"
  - [ ] Watch the thank-you page load
  - [ ] Console should show:
    - [ ] `[Refersion] Fire conversion: {...}`
    - [ ] `[Refersion] Conversion tracked for order: ...`
  - [ ] Thank-you page should show "Conversion tracked" status

- [ ] **Test Duplicate Prevention**
  - [ ] On the thank-you page, reload (Ctrl+R or Cmd+R)
  - [ ] Console should show: `[Refersion] Conversion already tracked`
  - [ ] Page should show "Conversion tracked" (already done)

- [ ] **Test with Manual Order**
  - [ ] Visit: `/thank-you?orderId=MANUAL-TEST&amount=25.50&currency=USD`
  - [ ] Check console for success message
  - [ ] Open DevTools Application/Storage tab
  - [ ] Check SessionStorage: should have `refersion_conversion_MANUAL-TEST`

### Refersion Dashboard Verification

- [ ] **Access Refersion Dashboard**
  - [ ] Log in: https://dashboard.refersion.com
  - [ ] Navigate to: Conversions or Reports section

- [ ] **Find Your Test Conversions**
  - [ ] Look for order IDs you tracked (TEST-*, ORD-*, MANUAL-TEST)
  - [ ] Verify Order ID appears correctly
  - [ ] Verify Amount matches what you sent
  - [ ] Verify Currency is correct
  - [ ] Check Timestamp matches when you sent it

- [ ] **Verify Affiliate Attribution**
  - [ ] Conversions should appear under your affiliate partner
  - [ ] Check that attribution looks correct

- [ ] **Check for Duplicates**
  - [ ] Each order ID should appear only once
  - [ ] No duplicate entries for same order
  - [ ] If duplicates exist, client-side prevention might not be working

## 🚀 Production Checklist

- [ ] **Update Thank-You Page URL**
  - [ ] In your payment processor integration, ensure you redirect to:
    - [ ] `/thank-you?orderId=YOUR_ORDER_ID&amount=YOUR_AMOUNT&currency=YOUR_CURRENCY`

- [ ] **Verify Environment Vars Set**
  - [ ] In Vercel project settings, confirm `NEXT_PUBLIC_REFERSION_MERCHANT_ID` is set
  - [ ] Value must be correct and without extra quotes

- [ ] **Test in Production Build**
  - [ ] Run: `npm run build`
  - [ ] Run: `npm run start`
  - [ ] Test tracking on localhost:3000
  - [ ] Verify tracking still works after build

- [ ] **Monitor Refersion Dashboard**
  - [ ] Check for tracked conversions in first 24 hours
  - [ ] Verify order amounts are correct
  - [ ] Look for any duplicate conversions
  - [ ] Confirm affiliate attribution appears

## 🔍 Troubleshooting Checklist

If something isn't working, go through this:

### Merchant ID Issues

- [ ] **Check .env.local**
  - [ ] File exists in project root?
  - [ ] Contains: `NEXT_PUBLIC_REFERSION_MERCHANT_ID=xxx`?
  - [ ] No extra quotes or spaces?
  - [ ] Dev server restarted after changing?

- [ ] **Verify Correct ID**
  - [ ] Logged into correct Refersion account?
  - [ ] ID matches dashboard Settings → Store Settings?
  - [ ] ID not from different store/account?

### Script Not Loading

- [ ] **Check Console Errors**
  - [ ] Any red errors in DevTools console?
  - [ ] Network tab: is `refersion.js` loading?
  - [ ] Status code 200 or 304 (success)?

- [ ] **Verify Script Source**
  - [ ] URL should be: `https://refersion.com/js/refersion.js`
  - [ ] This is official Refersion CDN?

- [ ] **Check Network**
  - [ ] Internet connection working?
  - [ ] VPN/Firewall blocking Refersion CDN?
  - [ ] Try disabling ad blockers

### Conversion Not Firing

- [ ] **Check Thank-You Page URL**
  - [ ] Has `?orderId=XXX` parameter?
  - [ ] Has `&amount=XXX` parameter?
  - [ ] Parameters not empty?

- [ ] **Verify Hook Loading**
  - [ ] Console should show: `[Refersion] Script loaded`?
  - [ ] If not, script not loaded (see above)
  - [ ] Wait 2-3 seconds after page load

- [ ] **Check Order Amount**
  - [ ] Amount is number, not string?
  - [ ] Amount > 0?
  - [ ] Amount < 999999?
  - [ ] Format: `99.99` (not `$99.99` or `99.99 USD`)?

### Duplicate Prevention Too Strict

- [ ] **Test in Incognito Window**
  - [ ] Open new incognito/private window
  - [ ] Test should work without "already tracked" message

- [ ] **Clear SessionStorage**
  - [ ] In DevTools Application tab, delete all SessionStorage
  - [ ] Refresh page and try again

- [ ] **Check Session Timeout**
  - [ ] Edit `lib/constants.ts`
  - [ ] Increase `REFERSION_SESSION_TIMEOUT` if needed

## 📊 Daily Monitoring (Production)

- [ ] Check Refersion dashboard daily first week
- [ ] Verify conversions appearing with correct amounts
- [ ] Watch for any spike in duplicates
- [ ] Monitor affiliate commission calculations
- [ ] Set up Refersion alerts/notifications

## 📝 Data Quality Checklist

Before marking as production-ready:

- [ ] **Order IDs**
  - [ ] Unique per order? ✓
  - [ ] Never reused? ✓
  - [ ] Consistent format? ✓

- [ ] **Amounts**
  - [ ] Match actual order totals? ✓
  - [ ] Exclude taxes/shipping if not included in order? ✓
  - [ ] Consistent decimal places (2)? ✓

- [ ] **Currencies**
  - [ ] Standard 3-letter codes? ✓
  - [ ] Supported by Refersion? ✓
  - [ ] Consistent across all orders? ✓

## ✨ Optional Enhancements

After basic setup works:

- [ ] **Add Customer Email**
  - [ ] Include `&email=customer@example.com` in thank-you URL
  - [ ] Helps Refersion identify customers

- [ ] **Track Item Count**
  - [ ] Include `&itemCount=3` parameter
  - [ ] Shows how many items per order

- [ ] **Server-Side Logging**
  - [ ] Implement database logging in `app/api/refersion/conversion/route.ts`
  - [ ] Track all conversions for auditing
  - [ ] Create reports on tracking success rate

- [ ] **Error Notifications**
  - [ ] Send alert if conversion tracking fails
  - [ ] Monitor console for `[Refersion]` errors
  - [ ] Set up Sentry/error tracking integration

- [ ] **Custom Dashboard**
  - [ ] Create admin page showing tracked conversions
  - [ ] Compare to actual orders in your system
  - [ ] Identify tracking gaps

## 🎯 Success Criteria

Your integration is working correctly when:

✅ Test page shows all 4 system checks passing  
✅ Console shows `[Refersion] Script loaded` message  
✅ Conversions appear in Refersion dashboard within 5 minutes  
✅ Thank-you page shows "Conversion tracked" status  
✅ Reload thank-you page → shows "already tracked" warning  
✅ Each order appears only once in Refersion dashboard  
✅ Order amounts match your actual transactions  
✅ Affiliate attribution appears correctly  

---

## Quick Commands Reference

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Check environment variable is set
echo $NEXT_PUBLIC_REFERSION_MERCHANT_ID

# Clear node_modules and reinstall
rm -rf node_modules && npm install
```

## File Locations Quick Reference

```
lib/
  ├── types.ts          ← TypeScript interfaces
  ├── constants.ts      ← Configuration (change TIMEOUT here)
  └── refersion.ts      ← Main hook (don't modify)

app/
  ├── layout.tsx        ← Script loading (has Refersion setup)
  ├── thank-you/page.tsx ← Conversion firing happens here
  ├── test-refersion/   ← Test page (for verification)
  └── api/refersion/
      └── conversion/
          └── route.ts  ← Optional server-side logging

.env.local            ← Your Merchant ID (NEVER commit!)
.env.example          ← Template (safe to commit)
```

---

**Last Updated:** 2024  
**Status:** Production Ready ✓
