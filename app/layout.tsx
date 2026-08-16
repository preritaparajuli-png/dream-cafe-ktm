import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext'; // आफ्नो CartContext को बाटो मिलाउनुहोस्

export const metadata: Metadata = {
  title: 'Dream Cafe | Express Beverage Delivery',
  description: 'Quick & Fresh Coffee and Drinks Delivery within 1-2 KM',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#FAF6F0',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#FAF6F0] text-[#2C2623] antialiased min-h-screen">
        <CartProvider>
          {/* w-full max-w-7xl ले गर्दा ल्यापटपमा पुरै स्क्रिन चिटिक्क भएर फैलिन्छ */}
          <div className="w-full max-w-7xl mx-auto min-h-screen flex flex-col bg-[#FAF6F0] shadow-sm">
            {children}
          </div>
        </CartProvider>
      </body>
    </html>
  );
}