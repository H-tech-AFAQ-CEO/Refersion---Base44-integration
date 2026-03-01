# Premium Refersion Integration Testing Guide

## Overview
This comprehensive testing guide ensures your Refersion affiliate tracking implementation works correctly in production. Follow these steps to verify tracking accuracy and debug issues.

## Prerequisites

### Environment Setup
1. **Refersion Account**: Active Refersion merchant account
2. **Merchant ID**: Configured in environment variables
3. **Test Orders**: Sample order data for testing
4. **Browser DevTools**: For debugging and verification

### Environment Variables
```bash
# .env.local
NEXT_PUBLIC_REFERSION_MERCHANT_ID=your_merchant_id_here
```

## Testing Checklist

### ✅ Phase 1: Basic Setup Verification

#### 1.1 Script Loading Test
- **Action**: Navigate to any page in your application
- **Expected**: Refersion script loads without errors
- **Verification**: 
  ```javascript
  // In browser console
  console.log(typeof window._refersion); // Should be 'object'
  console.log(window._refersion); // Should show Refersion object
  ```

#### 1.2 Merchant ID Configuration
- **Action**: Check console logs on page load
- **Expected**: No warnings about missing merchant ID
- **Verification**: Look for successful script load message

### ✅ Phase 2: Conversion Tracking Tests

#### 2.1 Basic Conversion Test
- **Action**: Visit thank-you page with test parameters
  ```
  /thank-you?orderId=TEST-001&amount=99.99&currency=USD&email=test@example.com
  ```
- **Expected**: 
  - Conversion tracked successfully
  - Green "Conversion tracked successfully" badge appears
  - No error messages in console

#### 2.2 Duplicate Prevention Test
- **Action**: Refresh the thank-you page with same parameters
- **Expected**: 
  - "Duplicate conversion prevented" message appears
  - No duplicate conversion sent to Refersion

#### 2.3 Error Handling Test
- **Action**: Visit with invalid parameters
  ```
  /thank-you?orderId=&amount=invalid&currency=INVALID
  ```
- **Expected**: 
  - Appropriate error messages displayed
  - Conversion not attempted
  - Graceful error handling

### ✅ Phase 3: Server-Side Fallback Tests

#### 3.1 API Route Health Check
- **Action**: Send GET request to `/api/refersion/conversion`
- **Expected**: 
  ```json
  {
    "status": "healthy",
    "merchantConfigured": true,
    "supportedCurrencies": ["USD", "EUR", "GBP", ...],
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
  ```

#### 3.2 Server-Side Conversion Test
- **Action**: Send POST request to API route
  ```bash
  curl -X POST /api/refersion/conversion \
    -H "Content-Type: application/json" \
    -d '{
      "id": "SERVER-TEST-001",
      "total": 149.99,
      "currency": "USD",
      "customerEmail": "server@example.com"
    }'
  ```
- **Expected**: Success response with conversion ID

### ✅ Phase 4: Cross-Browser Testing

#### 4.1 Browser Compatibility
- **Browsers to test**:
  - Chrome (latest)
  - Firefox (latest)
  - Safari (latest)
  - Edge (latest)
  - Mobile Safari (iOS)
  - Chrome Mobile (Android)

#### 4.2 Ad Blocker Testing
- **Action**: Enable ad blockers and test tracking
- **Expected**: Server-side fallback should still work

### ✅ Phase 5: Production Verification

#### 5.1 Refersion Dashboard Check
- **Action**: Log into Refersion dashboard
- **Expected**: Test conversions appear in conversion log
- **Verification**:
  - Order ID matches
  - Amount is correct
  - Currency is accurate
  - Timestamp is reasonable

#### 5.2 Affiliate Link Testing
- **Action**: Test with actual affiliate links
- **Steps**:
  1. Click affiliate link to your site
  2. Complete test purchase
  3. Verify affiliate credit in dashboard

## Debugging Tools

### Browser Console Commands
```javascript
// Check Refersion object
console.log(window._refersion);

// Check sessionStorage for tracking
console.log(sessionStorage.getItem('refersion_conversion_TEST-001'));

// Manually trigger conversion (for testing)
window._refersion.conversion({
  order_id: 'MANUAL-TEST',
  order_amount: '99.99',
  currency: 'USD'
});
```

### Network Tab Monitoring
1. Open DevTools → Network tab
2. Filter by "refersion"
3. Look for:
   - Script loading requests
   - Conversion API calls
   - Server-side fallback requests

### Common Issues & Solutions

#### Issue: Script Not Loading
**Symptoms**: `window._refersion` is undefined
**Causes**: 
- Missing merchant ID
- Network issues
- Ad blockers
**Solutions**:
1. Verify environment variables
2. Check network connectivity
3. Test with ad blockers disabled

#### Issue: Conversion Not Tracked
**Symptoms**: No error messages, but no conversion in dashboard
**Causes**:
- Invalid order data
- Script timing issues
- Refersion API errors
**Solutions**:
1. Validate order data format
2. Check script load timing
3. Monitor network requests

#### Issue: Duplicate Conversions
**Symptoms**: Same order tracked multiple times
**Causes**:
- Missing duplicate prevention
- Session storage issues
**Solutions**:
1. Verify sessionStorage implementation
2. Check duplicate window logic

## Performance Testing

### Load Testing
- **Tool**: Use tools like Lighthouse or WebPageTest
- **Metrics to monitor**:
  - Script load time
  - Conversion tracking time
  - Overall page performance

### Stress Testing
- **Scenario**: Multiple simultaneous conversions
- **Goal**: Ensure server-side API handles load
- **Method**: Use load testing tools

## Production Deployment Checklist

### Pre-Deployment
- [ ] Environment variables configured
- [ ] All tests passing in staging
- [ ] Error monitoring set up
- [ ] Analytics configured

### Post-Deployment
- [ ] Monitor conversion tracking for 24 hours
- [ ] Check Refersion dashboard for test conversions
- [ ] Verify error rates are acceptable
- [ ] Confirm affiliate links work correctly

## Monitoring & Alerting

### Key Metrics to Monitor
1. **Conversion Success Rate**: Should be >95%
2. **Script Load Errors**: Should be <1%
3. **API Response Times**: Should be <2 seconds
4. **Duplicate Conversion Rate**: Should be <0.1%

### Alert Setup
```javascript
// Example monitoring code
if (typeof window !== 'undefined') {
  window.addEventListener('error', (e) => {
    if (e.message.includes('refersion')) {
      // Send to monitoring service
      console.error('Refersion tracking error:', e);
    }
  });
}
```

## Support Resources

### Refersion Documentation
- [Refersion API Docs](https://docs.refersion.com)
- [JavaScript Integration Guide](https://docs.refersion.com/javascript-integration)
- [Best Practices](https://docs.refersion.com/best-practices)

### Troubleshooting Contacts
- **Technical Support**: support@refersion.com
- **Account Manager**: Your dedicated contact
- **Community Forum**: [Refersion Community](https://community.refersion.com)

## Test Data Templates

### Sample Order Data
```javascript
const testOrders = [
  {
    id: 'TEST-USD-001',
    total: 99.99,
    currency: 'USD',
    customerEmail: 'test-usd@example.com',
    products: [{
      id: 'PROD-001',
      name: 'Premium Product',
      price: 99.99,
      quantity: 1
    }]
  },
  {
    id: 'TEST-EUR-002',
    total: 149.99,
    currency: 'EUR',
    customerEmail: 'test-eur@example.com'
  },
  {
    id: 'TEST-GBP-003',
    total: 79.99,
    currency: 'GBP',
    customerEmail: 'test-gbp@example.com'
  }
];
```

### Affiliate Test Links
```
# Standard affiliate link
https://yourstore.com?ref=AFFILIATE_ID

# With campaign tracking
https://yourstore.com?ref=AFFILIATE_ID&utm_campaign=test

# Product-specific
https://yourstore.com/product/slug?ref=AFFILIATE_ID
```

## Final Verification

Before going live, ensure:
1. ✅ All test scenarios pass
2. ✅ Refersion dashboard shows test conversions
3. ✅ Error handling works correctly
4. ✅ Performance is acceptable
5. ✅ Cross-browser compatibility confirmed
6. ✅ Mobile devices work properly
7. ✅ Server-side fallback functions
8. ✅ Monitoring is configured

Your premium Refersion integration is now production-ready!
