# 🚀 START HERE - Refersion Integration Setup

Welcome! Your complete Refersion affiliate tracking system is ready. Follow these simple steps to get started.

---

## ⏱️ Time Required: 10 Minutes

### Step 1: Set Up Environment (2 minutes)

1. **Get your Merchant ID:**
   - Go to https://dashboard.refersion.com
   - Click: Settings → Store Settings
   - Copy your Merchant ID

2. **Create `.env.local` file:**
   ```bash
   # In your project root, create .env.local:
   NEXT_PUBLIC_REFERSION_MERCHANT_ID=your_merchant_id_here
   ```
   
   Replace `your_merchant_id_here` with the actual ID from step 1.

3. **Restart your dev server:**
   ```bash
   npm run dev
   ```

### Step 2: Test Your Setup (5 minutes)

1. **Open test page:**
   ```
   http://localhost:3000/test-refersion
   ```

2. **Run system tests:**
   - Click "Re-run Tests" button
   - All 4 checks should show ✅ Pass
   - If any fail, check error message

3. **Simulate a purchase:**
   - Fill in test order details
   - Click "Simulate Purchase → Thank You Page"
   - Watch your browser console (F12) for messages

4. **Verify success:**
   - Browser shows "Conversion tracked" status ✅
   - Console shows `[Refersion] Conversion tracked for order...`
   - Reload page → Shows "already tracked" (duplicate prevention working)

### Step 3: Verify in Refersion (3 minutes)

1. **Log into Refersion Dashboard:**
   ```
   https://dashboard.refersion.com
   ```

2. **Navigate to Conversions:**
   - Click: Conversions or Reports tab
   - Look for your test order ID

3. **Verify the data:**
   - Order ID appears? ✅
   - Amount matches? ✅
   - Currency correct? ✅

**Done! Your integration is working!** 🎉

---

## 📖 Documentation Guide

### Quick Answers

**"What exactly is set up?"**
→ Read: `README_REFERSION.md` (5 min read)

**"How do I integrate with my payment processor?"**
→ Read: `INTEGRATION_EXAMPLES.md` (look for your payment provider)

**"I need detailed setup instructions"**
→ Read: `REFERSION_SETUP.md` (20 min read)

**"Give me a step-by-step checklist"**
→ Read: `REFERSION_CHECKLIST.md` (follow along)

**"I need quick lookup reference"**
→ Read: `QUICK_REFERENCE.md` (bookmark this!)

**"Where are the files located?"**
→ Read: `PROJECT_STRUCTURE.md` (file guide)

---

## 🚀 Next Steps

### For Production Integration:

1. **Integrate with your payment processor**
   - See: `INTEGRATION_EXAMPLES.md`
   - Find your specific processor (Stripe, PayPal, etc.)
   - Copy code pattern

2. **After successful payment, redirect to:**
   ```
   /thank-you?orderId=ORDER_ID&amount=TOTAL&currency=USD
   ```

3. **Monitor Refersion dashboard**
   - Check daily for tracked orders
   - Verify amounts match your system
   - Look for duplicate conversions

4. **Deploy to production**
   - Set `NEXT_PUBLIC_REFERSION_MERCHANT_ID` in your Vercel env vars
   - Run through deployment checklist
   - Monitor first week closely

---

## 💡 Common Questions

### Q: Where do I add my Merchant ID?
**A:** Create `.env.local` file in your project root:
```bash
NEXT_PUBLIC_REFERSION_MERCHANT_ID=your_id_here
```

### Q: How do I know tracking is working?
**A:** Three ways:
1. Browser console shows `[Refersion] Conversion tracked` ✅
2. Refersion dashboard shows the order
3. Order appears with correct amount and currency

### Q: How do I prevent duplicate tracking?
**A:** Already built in! The system:
- Checks SessionStorage before firing
- Prevents same order ID from tracking twice
- Automatically expires after 30 minutes

### Q: What if I need to integrate with [payment processor]?
**A:** See `INTEGRATION_EXAMPLES.md` for:
- Stripe
- PayPal
- Square
- Shopify
- WooCommerce
- Custom checkout

### Q: Can I customize the thank-you page?
**A:** Yes! Edit `app/thank-you/page.tsx` to:
- Change UI layout
- Add order details
- Customize colors
- Add your branding

### Q: What happens if tracking fails?
**A:** The integration:
- Logs errors to browser console
- Shows error status on thank-you page
- Doesn't block order completion
- Allows manual retry later

---

## 🧪 Testing Checklist

Quick verification that everything works:

- [ ] `.env.local` created with Merchant ID
- [ ] Dev server restarted
- [ ] Test page loads: http://localhost:3000/test-refersion
- [ ] System tests show all ✅ Pass
- [ ] Simulate purchase completes
- [ ] Order appears in Refersion dashboard
- [ ] Amount and currency are correct
- [ ] Reload thank-you page → Shows duplicate warning
- [ ] Console shows success messages

---

## 📁 Key Files

**You need to know these files:**

| File | Purpose | Status |
|------|---------|--------|
| `.env.local` | Your Merchant ID | ⚠️ CREATE THIS |
| `app/thank-you/page.tsx` | Order confirmation page | ✓ Ready |
| `lib/refersion.ts` | Main conversion hook | ✓ Ready |
| `lib/constants.ts` | Configuration settings | ✓ Ready |
| `app/test-refersion/page.tsx` | Test interface | ✓ Ready |

---

## 🎯 What's Included

Your integration comes with:

✅ **Global Script Loading** - Refersion script loads on all pages  
✅ **Order Confirmation Page** - Thank-you page with tracking  
✅ **Duplicate Prevention** - Prevents double-counting  
✅ **Error Handling** - Graceful error management  
✅ **TypeScript Support** - Full type safety  
✅ **Test Page** - Interactive testing interface  
✅ **6 Documentation Files** - Complete guides  
✅ **Production Ready** - Enterprise-grade code  
✅ **Zero Dependencies** - Only uses Next.js  
✅ **Non-blocking** - Won't slow down your site  

---

## 📞 Help & Support

### If Something Isn't Working:

1. **Check browser console (F12)**
   - Look for `[Refersion]` messages
   - Error messages will explain the issue

2. **See troubleshooting guide**
   - Read: `REFERSION_SETUP.md` → "Troubleshooting" section
   - Most issues covered with solutions

3. **Verify environment setup**
   - `.env.local` created?
   - Merchant ID correct (copy/paste)?
   - Dev server restarted?

4. **Test in incognito window**
   - Fresh session without stale data
   - Helps isolate issues

---

## 🚀 Quick Start Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Check if Merchant ID is set
echo $NEXT_PUBLIC_REFERSION_MERCHANT_ID
```

---

## ✨ Key Features Explained

### Non-Blocking Script Loading
Your site won't slow down. The Refersion script loads after the page is ready.

### Duplicate Prevention
Same order ID won't be tracked twice in the same session. Prevents inflated commissions.

### Full TypeScript Support
Type-safe code means fewer bugs and better development experience.

### Comprehensive Error Handling
If something goes wrong, you'll see clear error messages in the console.

### Optional Server-Side Logging
Extra redundancy: conversions are also logged server-side for audit trail.

---

## 📊 How It Works (Simple Overview)

```
1. Customer completes purchase
   ↓
2. Payment processor confirms success
   ↓
3. Redirect to: /thank-you?orderId=123&amount=99.99&currency=USD
   ↓
4. Thank-you page extracts order data
   ↓
5. useRefersionTracking hook fires conversion
   ↓
6. Refersion records conversion + attributes to affiliate
   ↓
7. Affiliate gets commission credit
```

---

## 💰 Production Ready?

Your integration is production-ready when:

✅ You've set up `.env.local` with Merchant ID  
✅ Test page shows all 4 system checks passing  
✅ Test conversions appear in Refersion dashboard  
✅ You've integrated with your payment processor  
✅ You've tested with real test orders  
✅ No duplicate conversions appearing  
✅ Team is trained on how it works  

---

## 🎓 Learning Path

1. **First 5 min:** You are here! (START_HERE.md)
2. **Next 5 min:** Read `README_REFERSION.md` for overview
3. **Next 15 min:** Follow `REFERSION_SETUP.md` for detailed guide
4. **When needed:** Reference `INTEGRATION_EXAMPLES.md` for your payment processor
5. **For quick lookup:** Use `QUICK_REFERENCE.md`

---

## 🎉 You're Ready!

Everything is set up and documented. The hardest part is done!

**Next steps:**
1. Create `.env.local` with your Merchant ID
2. Restart dev server
3. Visit test page: http://localhost:3000/test-refersion
4. Verify everything works
5. Integrate with your payment processor

**Questions?** Check the relevant documentation file above.

---

## 📚 Complete Documentation Index

1. **START_HERE.md** (this file)
   - Quick orientation
   - 5-step setup

2. **README_REFERSION.md**
   - Feature overview
   - Quick reference
   - Configuration options

3. **REFERSION_SETUP.md**
   - Complete detailed guide
   - Architecture explanation
   - Troubleshooting guide

4. **REFERSION_CHECKLIST.md**
   - Step-by-step checklist
   - Testing procedures
   - Production checklist

5. **INTEGRATION_EXAMPLES.md**
   - Payment processor examples
   - Code patterns
   - Real-world scenarios

6. **QUICK_REFERENCE.md**
   - Code snippets
   - Quick lookups
   - Cheat sheets

7. **PROJECT_STRUCTURE.md**
   - File organization
   - File descriptions
   - When to edit files

8. **IMPLEMENTATION_COMPLETE.md**
   - What was built
   - File manifest
   - Getting started

---

## 🚀 Let's Go!

You have everything you need. Start with Step 1 above, and you'll be tracking conversions in 10 minutes.

**Happy tracking!** 🎯

---

**P.S.** - Bookmark `QUICK_REFERENCE.md` for fast lookups while working.

---

Version: 1.0.0 • Status: Production Ready ✓ • Last Updated: 2024
