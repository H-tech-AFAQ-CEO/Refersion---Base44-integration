import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Refersion Integration
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Production-ready affiliate tracking for Next.js with duplicate prevention and full TypeScript support
          </p>
        </div>

        {/* Quick Start */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Setup Card */}
          <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
            <div className="text-3xl mb-4">⚙️</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Quick Setup</h2>
            <ol className="text-gray-700 space-y-2 mb-6 text-sm">
              <li className="flex gap-3">
                <span className="font-semibold text-blue-600">1.</span>
                <span>Get Merchant ID from Refersion Dashboard</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-blue-600">2.</span>
                <span>Add to <code className="bg-gray-100 px-2 py-1 rounded">.env.local</code></span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-blue-600">3.</span>
                <span>Redirect to <code className="bg-gray-100 px-2 py-1 rounded">/thank-you</code> page</span>
              </li>
            </ol>
            <a
              href="/REFERSION_SETUP.md"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Read Full Setup Guide →
            </a>
          </div>

          {/* Test Card */}
          <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
            <div className="text-3xl mb-4">🧪</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Test Your Setup</h2>
            <p className="text-gray-700 text-sm mb-6">
              Use our interactive test page to verify:
            </p>
            <ul className="text-gray-700 space-y-2 mb-6 text-sm">
              <li>✓ Refersion script loads correctly</li>
              <li>✓ Conversions fire properly</li>
              <li>✓ Duplicate prevention works</li>
            </ul>
            <Link
              href="/test-refersion"
              className="inline-block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
            >
              Launch Test Page →
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200 mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Key Features</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-100">
                  <svg className="h-4 w-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Non-blocking Script Load</h3>
                <p className="text-sm text-gray-600">Refersion loads after page interaction for zero performance impact</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-100">
                  <svg className="h-4 w-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Duplicate Prevention</h3>
                <p className="text-sm text-gray-600">SessionStorage prevents same order from tracking twice</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-100">
                  <svg className="h-4 w-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Full TypeScript Support</h3>
                <p className="text-sm text-gray-600">Complete type safety for order data and API responses</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-100">
                  <svg className="h-4 w-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Optional Server Logging</h3>
                <p className="text-sm text-gray-600">Audit trail via API route for maximum reliability</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-100">
                  <svg className="h-4 w-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Production Ready</h3>
                <p className="text-sm text-gray-600">Error handling, validation, and comprehensive logging</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-100">
                  <svg className="h-4 w-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Easy Integration</h3>
                <p className="text-sm text-gray-600">Simple API - just pass order data and it handles the rest</p>
              </div>
            </div>
          </div>
        </div>

        {/* Integration Steps */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-8 mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">How to Integrate</h2>
          
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-blue-600 text-white font-semibold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Get Your Merchant ID</h3>
                <p className="text-gray-700 text-sm">
                  Log in to <a href="https://dashboard.refersion.com" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Refersion Dashboard</a> → Settings → Copy Merchant ID
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-blue-600 text-white font-semibold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Set Environment Variable</h3>
                <p className="text-gray-700 text-sm">
                  Add to <code className="bg-white px-2 py-1 rounded">.env.local</code>:
                </p>
                <code className="block bg-white p-3 rounded mt-2 text-sm border border-gray-300 font-mono">
                  NEXT_PUBLIC_REFERSION_MERCHANT_ID=your_id_here
                </code>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-blue-600 text-white font-semibold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Redirect After Purchase</h3>
                <p className="text-gray-700 text-sm">
                  After payment processing, redirect to:
                </p>
                <code className="block bg-white p-3 rounded mt-2 text-sm border border-gray-300 font-mono break-all">
                  /thank-you?orderId=123&amount=99.99&currency=USD
                </code>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-blue-600 text-white font-semibold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Done! Track Conversions</h3>
                <p className="text-gray-700 text-sm">
                  Check your Refersion dashboard for tracked conversions
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Documentation Links */}
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-2">📖 Full Setup Guide</h3>
            <p className="text-sm text-gray-600 mb-4">
              Complete documentation with examples and troubleshooting
            </p>
            <a
              href="/REFERSION_SETUP.md"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Read Documentation →
            </a>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-2">✅ Implementation Checklist</h3>
            <p className="text-sm text-gray-600 mb-4">
              Step-by-step checklist to ensure everything is set up correctly
            </p>
            <a
              href="/REFERSION_CHECKLIST.md"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              View Checklist →
            </a>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-2">🧪 Test Integration</h3>
            <p className="text-sm text-gray-600 mb-4">
              Interactive page to verify your Refersion setup is working
            </p>
            <Link
              href="/test-refersion"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Launch Test Page →
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
          <p>
            Built for Next.js 13+ • App Router • TypeScript • Production Ready
          </p>
        </div>
      </div>
    </div>
  );
}
