import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';

// १. Metadata लाई यसरी स्पष्ट रूपमा राख्नुहोस्
export const metadata: Metadata = {
  title: 'Dream Cafe | Express Beverage Delivery',
  description: 'Quick & Fresh Coffee and Drinks Delivery within 1-2 KM',
  icons: {
    icon: '/logo.png',
  },
  manifest: '/manifest.json',
};

// २. Viewport लाई अलग राख्नु ठिक छ, तर यो सही तरिका हो
export const viewport: Viewport = {
  themeColor: '#FAF6F0',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Apple touch icon को लागि मेटा ट्याग */}
        <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body className="bg-[#FAF6F0] text-[#2C2623] antialiased min-h-screen">
        <CartProvider>
          <div className="w-full max-w-7xl mx-auto min-h-screen flex flex-col bg-[#FAF6F0] shadow-sm">
            {children}
          </div>
        </CartProvider>
      </body>
    </html>
  );
}