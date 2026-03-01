import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter, Playfair_Display, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { REFERSION_SCRIPT_URL, REFERSION_MERCHANT_ID } from '@/lib/constants'
import './globals.css'

// Premium typography configuration
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Premium E-commerce Store',
  description: 'Experience premium shopping with affiliate tracking powered by Refersion',
  generator: 'Next.js',
  keywords: ['e-commerce', 'premium', 'shopping', 'affiliate'],
  authors: [{ name: 'Premium Store' }],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
        
        {/* 
          Refersion Affiliate Tracking Script
          - Premium implementation with comprehensive error handling
          - Loads after interactive (non-blocking)
          - Requires NEXT_PUBLIC_REFERSION_MERCHANT_ID env variable
          - Conversions are tracked on thank-you page via useRefersionTracking hook
        */}
        {REFERSION_MERCHANT_ID && (
          <Script
            id="refersion-tracking"
            src={REFERSION_SCRIPT_URL}
            strategy="afterInteractive"
            onLoad={() => {
              console.log('[Refersion] Premium tracking script loaded successfully');
              // Initialize Refersion with merchant ID
              if (typeof window !== 'undefined' && (window as any)._refersion) {
                (window as any)._refersion.setMerchant(REFERSION_MERCHANT_ID);
              }
            }}
            onError={(error) => {
              console.error('[Refersion] Premium tracking script failed to load:', error);
            }}
          />
        )}
      </body>
    </html>
  )
}
