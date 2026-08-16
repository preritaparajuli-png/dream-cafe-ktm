'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF6F0]/90 backdrop-blur-md border-b border-[#EAE3D2] px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo and Cafe Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-11 w-11 rounded-full overflow-hidden border-2 border-[#C86D51] shadow-md bg-white flex items-center justify-center shrink-0">
            <Image
              src="/logo.png"
              alt="Dream Cafe Logo"
              width={44}
              height={44}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform"
              priority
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