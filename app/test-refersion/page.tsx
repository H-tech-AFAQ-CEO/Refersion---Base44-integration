'use client';

/**
 * Refersion Integration Test & Demo Page
 * 
 * Use this page during development to test the Refersion tracking integration
 * This page helps verify:
 * - Script loads correctly
 * - Conversions fire properly
 * - Duplicate prevention works
 * - Data passes correctly to Refersion
 * 
 * URL: http://localhost:3000/test-refersion
 */

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  isRefersionAvailable,
  getRefersionObject,
  clearRefersionTracking,
} from '@/lib/refersion';
import { REFERSION_MERCHANT_ID } from '@/lib/constants';

interface TestResult {
  name: string;
  status: 'pending' | 'pass' | 'fail';
  message: string;
}

export default function TestRefersionPage() {
  const router = useRouter();
  const [tests, setTests] = useState<TestResult[]>([]);
  const [orderId, setOrderId] = useState('TEST-' + Date.now());
  const [amount, setAmount] = useState('49.99');
  const [currency, setCurrency] = useState('USD');

  /**
   * Run all tests to verify Refersion integration
   */
  const runAllTests = async () => {
    const results: TestResult[] = [
      {
        name: 'Environment Configuration',
        status: 'pending',
        message: '',
      },
      {
        name: 'Refersion Script Available',
        status: 'pending',
        message: '',
      },
      {
        name: 'Refersion Object Structure',
        status: 'pending',
        message: '',
      },
      {
        name: 'SessionStorage Available',
        status: 'pending',
        message: '',
      },
    ];

    // Test 1: Environment Configuration
    if (REFERSION_MERCHANT_ID) {
      results[0] = {
        ...results[0],
        status: 'pass',
        message: `Merchant ID configured: ${REFERSION_MERCHANT_ID.substring(0, 8)}...`,
      };
    } else {
      results[0] = {
        ...results[0],
        status: 'fail',
        message: 'NEXT_PUBLIC_REFERSION_MERCHANT_ID not set',
      };
    }

    setTests([...results]);

    // Wait a moment for script to potentially load
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Test 2: Refersion Script Available
    const refersionAvailable = isRefersionAvailable();
    results[1] = {
      ...results[1],
      status: refersionAvailable ? 'pass' : 'fail',
      message: refersionAvailable
        ? 'window.refersion.track.conversion is available'
        : 'Refersion script not yet loaded. Waiting for page to stabilize...',
    };

    // Test 3: Refersion Object Structure
    const refersion = getRefersionObject();
    results[2] = {
      ...results[2],
      status: refersion ? 'pass' : 'fail',
      message: refersion
        ? 'Refersion object exists with correct structure'
        : 'Refersion object not found',
    };

    // Test 4: SessionStorage Available
    try {
      sessionStorage.setItem('test', 'test');
      sessionStorage.removeItem('test');
      results[3] = {
        ...results[3],
        status: 'pass',
        message: 'SessionStorage available for duplicate prevention',
      };
    } catch {
      results[3] = {
        ...results[3],
        status: 'fail',
        message: 'SessionStorage not available (private mode?)',
      };
    }

    setTests(results);
  };

  /**
   * Simulate a test conversion
   */
  const testConversion = () => {
    const thankYouUrl = `/thank-you?orderId=${encodeURIComponent(
      orderId
    )}&amount=${amount}&currency=${currency}`;

    router.push(thankYouUrl);
  };

  /**
   * Clear all test data
   */
  const handleClearData = () => {
    clearRefersionTracking();
    sessionStorage.clear();
    alert('All test data cleared. You can now perform fresh tracking tests.');
    window.location.reload();
  };

  useEffect(() => {
    // Auto-run tests on page load
    runAllTests();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Refersion Integration Test
          </h1>
          <p className="text-gray-600">
            Verify your Refersion tracking setup is working correctly
          </p>
        </div>

        {/* Test Results */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">System Checks</h2>

          <div className="space-y-3">
            {tests.map((test, idx) => (
              <div key={idx} className="flex items-start gap-4 pb-3 border-b last:border-b-0">
                <div className="flex-shrink-0 mt-1">
                  {test.status === 'pending' && (
                    <div className="w-6 h-6 rounded-full bg-gray-200 animate-pulse" />
                  )}
                  {test.status === 'pass' && (
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                  {test.status === 'fail' && (
                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                      <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <p className="font-medium text-gray-900">{test.name}</p>
                  <p className="text-sm text-gray-600">{test.message}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={runAllTests}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Re-run Tests
          </button>
        </div>

        {/* Test Conversion Simulator */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Test Conversion</h2>

          <p className="text-sm text-gray-600 mb-4">
            Use this form to simulate a customer purchase and test the conversion tracking flow.
          </p>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Order ID
              </label>
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g., ORD-2024-001"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                Must be unique for each test
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="99.99"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Currency
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>USD</option>
                  <option>EUR</option>
                  <option>GBP</option>
                  <option>CAD</option>
                  <option>AUD</option>
                  <option>JPY</option>
                </select>
              </div>
            </div>
          </div>

          <button
            onClick={testConversion}
            className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Simulate Purchase → Thank You Page
          </button>
        </div>

        {/* Debug Information */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Debug Information</h2>

          <div className="space-y-3 text-sm">
            <div>
              <p className="text-gray-600">
                <strong>Merchant ID:</strong>{' '}
                {REFERSION_MERCHANT_ID
                  ? `${REFERSION_MERCHANT_ID.substring(0, 12)}...`
                  : 'Not configured'}
              </p>
            </div>

            <div>
              <p className="text-gray-600">
                <strong>Refersion Available:</strong>{' '}
                <code className="bg-gray-100 px-2 py-1 rounded">
                  {isRefersionAvailable() ? 'true' : 'false'}
                </code>
              </p>
            </div>

            <div>
              <p className="text-gray-600 mb-2">
                <strong>SessionStorage Tracking Records:</strong>
              </p>
              <div className="bg-gray-50 p-3 rounded max-h-40 overflow-y-auto">
                {Object.keys(sessionStorage)
                  .filter((key) => key.startsWith('refersion_conversion_'))
                  .length > 0 ? (
                  <ul className="space-y-1">
                    {Object.keys(sessionStorage)
                      .filter((key) => key.startsWith('refersion_conversion_'))
                      .map((key) => (
                        <li key={key} className="font-mono text-xs text-gray-700">
                          {key.replace('refersion_conversion_', 'Order: ')}
                        </li>
                      ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 text-xs">No conversions tracked yet</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Browser Console Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="font-semibold text-blue-900 mb-3">📋 Console Monitoring</h3>
          <p className="text-sm text-blue-800 mb-3">
            Open your browser DevTools (F12) and watch the Console tab for Refersion messages:
          </p>
          <ul className="text-sm text-blue-800 space-y-2">
            <li>✅ Look for: <code className="bg-blue-100 px-2 py-1 rounded">[Refersion] Script loaded</code></li>
            <li>✅ Look for: <code className="bg-blue-100 px-2 py-1 rounded">[Refersion] Fire conversion</code></li>
            <li>✅ Look for: <code className="bg-blue-100 px-2 py-1 rounded">[Refersion] Conversion tracked</code></li>
            <li>⚠️ Warning: <code className="bg-blue-100 px-2 py-1 rounded">[Refersion] already tracked</code> (duplicate prevention)</li>
          </ul>
        </div>

        {/* Testing Workflow */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Testing Workflow</h2>

          <ol className="space-y-3 text-sm text-gray-700">
            <li className="flex gap-3">
              <span className="font-semibold text-blue-600">1.</span>
              <span>
                Verify all system checks above pass (especially "Refersion Script Available")
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-blue-600">2.</span>
              <span>
                Open DevTools Console (F12) in a new panel
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-blue-600">3.</span>
              <span>
                Click "Simulate Purchase → Thank You Page" above
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-blue-600">4.</span>
              <span>
                Watch console for <code className="bg-gray-100 px-2 py-1 rounded">[Refersion]</code> messages
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-blue-600">5.</span>
              <span>
                Check Refersion dashboard for the tracked conversion
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-blue-600">6.</span>
              <span>
                Reload the page to verify duplicate prevention works
              </span>
            </li>
          </ol>

          <button
            onClick={handleClearData}
            className="mt-6 px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition-colors text-sm"
          >
            Clear All Test Data
          </button>
        </div>

        <div className="mt-8 text-center">
          <a
            href="/"
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
