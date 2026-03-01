# Project Structure - Refersion Integration

Complete file tree and description of all files in the Refersion integration.

## 📂 Full Directory Tree

```
project-root/
│
├── app/
│   ├── layout.tsx                              ⭐ ROOT LAYOUT - Refersion script loads here
│   ├── page.tsx                                📄 Home page with integration guide
│   │
│   ├── thank-you/
│   │   └── page.tsx                            ⭐ ORDER CONFIRMATION PAGE - Conversion fires here
│   │
│   ├── test-refersion/
│   │   └── page.tsx                            🧪 Interactive test page
│   │
│   ├── api/
│   │   └── refersion/
│   │       └── conversion/
│   │           └── route.ts                    📊 Optional: Server-side conversion logging
│   │
│   ├── globals.css                             (existing, no changes)
│   └── ... (other app routes)
│
├── lib/
│   ├── refersion.ts                            ⭐ MAIN HOOK - useRefersionTracking
│   ├── constants.ts                            ⚙️ Configuration & constants
│   ├── types.ts                                🔧 TypeScript interfaces
│   ├── utils.ts                                (existing, no changes)
│   └── ... (other utilities)
│
├── public/                                     (no changes)
│   ├── icon.svg
│   ├── icon-light-32x32.png
│   ├── icon-dark-32x32.png
│   └── apple-icon.png
│
├── Documentation/
│   ├── REFERSION_SETUP.md                      📖 Complete setup guide
│   ├── REFERSION_CHECKLIST.md                  ✅ Implementation checklist
│   ├── INTEGRATION_EXAMPLES.md                 💡 Payment processor examples
│   ├── README_REFERSION.md                     📚 Quick reference
│   ├── IMPLEMENTATION_COMPLETE.md              ✨ This implementation summary
│   ├── PROJECT_STRUCTURE.md                    📁 This file
│   └── REFERSION_SETUP.md, etc.                (all in root for easy access)
│
├── Environment Files
│   ├── .env.local                              🔑 Your Merchant ID (CREATE THIS)
│   ├── .env.example                            📋 Template (safe to commit)
│   ├── .gitignore                              (existing, includes .env.local)
│   └── ... (other config)
│
├── Package & Config
│   ├── package.json                            (existing, no changes needed)
│   ├── package-lock.json                       (existing)
│   ├── tsconfig.json                           (existing)
│   ├── next.config.mjs                         (existing)
│   └── tailwind.config.ts                      (existing)
│
└── (Other files - unchanged)
```

---

## 📝 File Descriptions

### Core Refersion Files

#### `lib/types.ts` (NEW - 69 lines)
**Purpose:** TypeScript interfaces for type safety

**Contains:**
- `OrderData` - Order information for conversion tracking
- `OrderItem` - Individual item details
- `RefersionConversionResponse` - API response type
- `RefersionConversionData` - Data sent to Refersion
- `UseRefersionTrackingReturn` - Hook return type

**When to edit:** Only if you need to extend data types

---

#### `lib/constants.ts` (NEW - 56 lines)
**Purpose:** Configuration constants for Refersion

**Contains:**
- `REFERSION_SCRIPT_URL` - CDN URL
- `REFERSION_MERCHANT_ID` - From environment
- `REFERSION_SESSION_TIMEOUT` - Duplicate prevention window
- `ORDER_VALIDATION` - Min/max amounts, valid currencies

**When to edit:**
- Change duplicate prevention timeout
- Add custom currencies
- Adjust validation rules

---

#### `lib/refersion.ts` (NEW - 271 lines)
**Purpose:** Main hook and utility functions

**Exports:**
- `useRefersionTracking()` - Main React hook (use this in components)
- `getRefersionObject()` - Direct access to Refersion
- `isRefersionAvailable()` - Check if loaded
- `clearRefersionTracking()` - Clear tracking records (testing)

**When to edit:** Rarely - only for advanced customization

---

### Page Components

#### `app/layout.tsx` (UPDATED)
**What changed:** Added Refersion script loading

**Key additions:**
- Import `Script` from Next.js
- Import constants and merchant ID
- Add `<Script>` component with:
  - `src={REFERSION_SCRIPT_URL}`
  - `strategy="afterInteractive"` (non-blocking)
  - `onLoad` and `onError` handlers

**Rest of file:** Unchanged - all existing content preserved

---

#### `app/page.tsx` (NEW - 269 lines)
**Purpose:** Home page with Refersion integration guide

**Contains:**
- Quick start section
- Key features overview
- Integration steps
- Documentation links
- Test page link

**When to edit:** Customize UI, add your branding

---

#### `app/thank-you/page.tsx` (NEW - 239 lines)
**Purpose:** Order confirmation page with conversion tracking

**Key features:**
- Extract order ID, amount, currency from URL params
- Call `useRefersionTracking()` hook
- Display order summary UI
- Show conversion status (tracking, success, error)
- Handle Suspense for searchParams

**URL format:** `/thank-you?orderId=123&amount=99.99&currency=USD`

**When to edit:** Customize order display UI, add order details

---

#### `app/test-refersion/page.tsx` (NEW - 399 lines)
**Purpose:** Interactive testing interface

**Features:**
- System checks (4 automated tests)
- Test conversion simulator
- Debug information display
- SessionStorage inspection
- Clear test data button

**URL:** http://localhost:3000/test-refersion

**When to use:** During development and before production

---

### API Routes

#### `app/api/refersion/conversion/route.ts` (NEW - 155 lines)
**Purpose:** Optional server-side conversion logging

**Features:**
- POST endpoint for conversion logging
- Duplicate prevention (5-minute window)
- Request validation
- In-memory tracking log
- CORS handling

**URL:** POST `/api/refersion/conversion`

**Optional:** Called automatically by client, but can be disabled

**When to edit:** Implement database logging for audit trail

---

### Configuration Files

#### `.env.local` (CREATE THIS)
**What to add:**
```bash
NEXT_PUBLIC_REFERSION_MERCHANT_ID=your_merchant_id_here
```

**How to get value:**
1. Log in to: https://dashboard.refersion.com
2. Go to: Settings → Store Settings
3. Copy: Your Merchant ID

**Important:**
- File is in `.gitignore` (doesn't commit to git)
- `NEXT_PUBLIC_` prefix makes it accessible in browser (required for Refersion)
- Restart dev server after creating

---

#### `.env.example` (NEW - 9 lines)
**Purpose:** Template for environment variables

**Contains:** Template showing required variables (no secrets)

**When to use:** Commit to git for team reference

**Safe to commit:** Yes (no sensitive data)

---

### Documentation Files

#### `README_REFERSION.md` (NEW - 413 lines)
**Reading time:** 10-15 minutes

**Best for:** Quick overview and quick reference

**Covers:**
- What's included
- Quick start (3 steps)
- Project structure
- How it works
- Configuration reference
- Troubleshooting guide

**Read first:** Yes - for orientation

---

#### `REFERSION_SETUP.md` (NEW - 499 lines)
**Reading time:** 20-30 minutes

**Best for:** Detailed setup and configuration

**Covers:**
- Complete step-by-step setup
- Architecture explanation
- Usage examples
- Testing procedures
- Advanced configuration
- Production verification
- Troubleshooting (detailed)

**Read after:** README_REFERSION.md

---

#### `REFERSION_CHECKLIST.md` (NEW - 288 lines)
**Reading time:** 10-15 minutes

**Best for:** Following along step-by-step

**Covers:**
- Setup phase checklist
- Testing phase checklist
- Production checklist
- Daily monitoring tasks
- File locations reference
- Quick commands

**Read along with:** Actual implementation

---

#### `INTEGRATION_EXAMPLES.md` (NEW - 560 lines)
**Reading time:** 15-20 minutes

**Best for:** Payment processor integration

**Covers:**
- Stripe integration example
- PayPal integration example
- Square integration example
- Shopify integration example
- WooCommerce integration example
- Custom checkout flow
- Testing patterns

**Read when:** Integrating with payment processor

---

#### `IMPLEMENTATION_COMPLETE.md` (NEW - 418 lines)
**Reading time:** 10 minutes

**Best for:** Overview of what was built

**Covers:**
- What was built (summary)
- Files created (manifest)
- Getting started (quick steps)
- Key features
- Testing instructions
- Troubleshooting links

**Read when:** You want a summary

---

#### `PROJECT_STRUCTURE.md` (NEW - this file)
**Reading time:** 5 minutes

**Best for:** Understanding file organization

**Covers:**
- Complete directory tree
- File descriptions
- When to edit each file
- File purposes

**Read when:** You need to find a file

---

## 🔄 File Dependencies

### Files that depend on each other:

```
lib/constants.ts
  ↓ (used by)
  ├── app/layout.tsx (loads REFERSION_SCRIPT_URL, REFERSION_MERCHANT_ID)
  ├── lib/refersion.ts (uses all constants)
  └── app/test-refersion/page.tsx (displays REFERSION_MERCHANT_ID)

lib/types.ts
  ↓ (used by)
  ├── lib/refersion.ts (OrderData, RefersionConversionData types)
  ├── app/thank-you/page.tsx (OrderData type)
  └── app/api/refersion/conversion/route.ts (ConversionRequest type)

lib/refersion.ts
  ↓ (used by)
  ├── app/thank-you/page.tsx (useRefersionTracking hook)
  ├── app/test-refersion/page.tsx (all utilities)
  └── app/api/refersion/conversion/route.ts (optional integration)

app/layout.tsx
  ↓ (parent of)
  ├── app/page.tsx
  ├── app/thank-you/page.tsx
  ├── app/test-refersion/page.tsx
  └── All other routes
```

---

## ✏️ Which Files to Edit

### ✅ SAFE to Edit (and encouraged)
- `.env.local` - Add your Merchant ID here
- `app/thank-you/page.tsx` - Customize order display
- `app/page.tsx` - Customize home page UI
- `lib/constants.ts` - Adjust configuration settings
- `app/api/refersion/conversion/route.ts` - Add database logging

### ⚠️ CAREFUL when Editing (only if you know what you're doing)
- `lib/refersion.ts` - Main hook logic
- `app/layout.tsx` - Root layout
- `lib/types.ts` - TypeScript definitions

### 🚫 DON'T Edit (not part of integration)
- `package.json` - No dependencies to add
- `tsconfig.json` - Already configured
- `next.config.mjs` - Not needed for this integration
- `tailwind.config.ts` - Not needed

---

## 📊 File Statistics

| File | Lines | Type | Status |
|------|-------|------|--------|
| `lib/types.ts` | 69 | Types | ✓ New |
| `lib/constants.ts` | 56 | Config | ✓ New |
| `lib/refersion.ts` | 271 | Hook | ✓ New |
| `app/layout.tsx` | +21 | Updated | ✓ Modified |
| `app/page.tsx` | 269 | Page | ✓ New |
| `app/thank-you/page.tsx` | 239 | Page | ✓ New |
| `app/test-refersion/page.tsx` | 399 | Page | ✓ New |
| `app/api/refersion/conversion/route.ts` | 155 | API | ✓ New |
| Documentation | 2,200+ | Docs | ✓ New |
| `.env.example` | 9 | Config | ✓ New |

**Total New Code:** ~3,200+ lines

---

## 🎯 Quick File Finder

**"Where do I set up Refersion?"**
→ `lib/constants.ts`

**"Where does the script load?"**
→ `app/layout.tsx`

**"Where does conversion fire?"**
→ `app/thank-you/page.tsx` + `lib/refersion.ts`

**"Where do I test?"**
→ `app/test-refersion/page.tsx`

**"Where do I add my Merchant ID?"**
→ `.env.local`

**"How do I configure?"**
→ `lib/constants.ts`

**"What's the main hook?"**
→ `lib/refersion.ts`

**"What are the types?"**
→ `lib/types.ts`

**"How do I integrate with payment processor?"**
→ See `INTEGRATION_EXAMPLES.md`

**"I need detailed setup steps"**
→ See `REFERSION_SETUP.md`

---

## 🔍 Finding Things

### By Functionality

**Global Script Loading:**
→ `app/layout.tsx` (5-10 lines added)

**Conversion Tracking Logic:**
→ `lib/refersion.ts` (lines 80-200)

**Order Confirmation UI:**
→ `app/thank-you/page.tsx` (lines 90-150)

**Duplicate Prevention:**
→ `lib/refersion.ts` (lines 50-80) + `lib/constants.ts` (lines 15-20)

**Configuration:**
→ `lib/constants.ts` (entire file)

**Type Definitions:**
→ `lib/types.ts` (entire file)

### By Layer

**Presentation Layer (UI):**
- `app/page.tsx` - Home
- `app/thank-you/page.tsx` - Order confirmation
- `app/test-refersion/page.tsx` - Test interface

**Business Logic Layer:**
- `lib/refersion.ts` - Main hook with tracking logic
- `lib/constants.ts` - Configuration

**Data Layer:**
- `lib/types.ts` - Type definitions

**Infrastructure Layer:**
- `app/layout.tsx` - Script loading
- `app/api/refersion/conversion/route.ts` - Server logging

---

## 📚 Documentation Organization

```
High-Level Overview
    ↓
    README_REFERSION.md (quick reference)
    ↓
    ├── Want detailed setup?
    │   → REFERSION_SETUP.md
    │
    ├── Want step-by-step checklist?
    │   → REFERSION_CHECKLIST.md
    │
    ├── Want payment processor examples?
    │   → INTEGRATION_EXAMPLES.md
    │
    ├── Need to understand file structure?
    │   → PROJECT_STRUCTURE.md (this file)
    │
    └── Want implementation summary?
        → IMPLEMENTATION_COMPLETE.md
```

---

## ✅ Verification Checklist

Verify all files are in place:

**Core Files:**
- [ ] `lib/types.ts` exists
- [ ] `lib/constants.ts` exists
- [ ] `lib/refersion.ts` exists (271 lines)
- [ ] `app/layout.tsx` updated with Script component

**Pages:**
- [ ] `app/page.tsx` exists (269 lines)
- [ ] `app/thank-you/page.tsx` exists (239 lines)
- [ ] `app/test-refersion/page.tsx` exists (399 lines)

**API:**
- [ ] `app/api/refersion/conversion/route.ts` exists (155 lines)

**Configuration:**
- [ ] `.env.example` exists in root
- [ ] `.env.local` created (with your Merchant ID)

**Documentation:**
- [ ] `README_REFERSION.md` exists
- [ ] `REFERSION_SETUP.md` exists
- [ ] `REFERSION_CHECKLIST.md` exists
- [ ] `INTEGRATION_EXAMPLES.md` exists
- [ ] `IMPLEMENTATION_COMPLETE.md` exists
- [ ] `PROJECT_STRUCTURE.md` exists (this file)

**All present?** ✅ You're ready to go!

---

## 🚀 Getting Started from Here

1. **First time?** → Read `README_REFERSION.md` (5 min)
2. **Setting up?** → Follow `REFERSION_CHECKLIST.md` (10 min)
3. **Need details?** → Read `REFERSION_SETUP.md` (20 min)
4. **Integrating payment?** → See `INTEGRATION_EXAMPLES.md` (15 min)
5. **Lost?** → Check this file for file locations

---

## 📞 Support

- **Setup issues** → REFERSION_SETUP.md → Troubleshooting
- **Integration issues** → INTEGRATION_EXAMPLES.md
- **Testing issues** → REFERSION_CHECKLIST.md
- **File not found** → This file (PROJECT_STRUCTURE.md)

---

**Last Updated:** 2024  
**Version:** 1.0.0  
**Status:** Complete ✓
