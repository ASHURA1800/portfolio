'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export function LoginFooter() {
  return (
    <div className="flex items-center justify-between text-sm mt-8 px-2">
      <Link 
        href="/" 
        className="inline-flex items-center gap-2 font-semibold transition-all hover:translate-x-[-4px] text-[#1a1a2e] hover:text-[#e3350d]"
      >
        <ArrowLeft size={16} />
        Back to site
      </Link>
      <span 
        className="font-bold tracking-wide"
        style={{ 
          color: '#6c7791',
          fontFamily: 'Poppins, sans-serif',
        }}
      >
        Portfolio Admin
      </span>
    </div>
  );
}
