'use client';

import { useEffect, useState } from 'react';

export default function StatusBadge() {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const currentHour = now.getHours();
      // Store open hours: 8 AM (8) to 8 PM (20)
      if (currentHour >= 8 && currentHour < 20) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#EAE3D2] bg-white px-3.5 py-1 text-xs font-bold shadow-sm">
      <span className={`h-2 w-2 rounded-full ${isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
      <span className="text-[#2C2623]">
        {isOpen ? 'Store Open Now (8 AM - 10 PM)' : 'Store Closed (Opens at 8 AM)'}
      </span>
    </div>
  );
}