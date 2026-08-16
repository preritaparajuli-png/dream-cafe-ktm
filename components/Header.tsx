'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF6F0]/90 backdrop-blur-md border-b border-[#EAE3D2] px-4 py-3 shrink-0">
      <div className="flex items-center justify-between">
        
        {/* Logo and Cafe Name */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#C86D51] shadow-sm bg-white">
            <Image
              src="/logo.png" // public/logo.png मा आफ्नो लोगो राख्नुहोला
              alt="Dream Cafe Logo"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h1 className="text-base font-black text-[#2C2623] leading-tight tracking-wide">DREAM CAFE</h1>
            <p className="text-[10px] font-bold text-[#C86D51]">Express Beverage Delivery</p>
          </div>
        </Link>

        {/* Live Status Indicator */}
        <div className="flex items-center gap-1.5 rounded-full bg-emerald-100 border border-emerald-200 px-2.5 py-1 text-[10px] font-extrabold text-emerald-800">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Open Now</span>
        </div>

      </div>
    </header>
  );
}