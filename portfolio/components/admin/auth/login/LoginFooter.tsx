'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export function LoginFooter() {
  return (
    <div className="flex items-center justify-between text-sm mt-8 px-2">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-semibold transition-all hover:translate-x-[-4px]"
        style={{ color: '#ffffff' }}
      >
        <ArrowLeft size={16} />
        Back to site
      </Link>
      <span
        className="font-bold tracking-wide"
        style={{
          color: 'rgba(255, 255, 255, 0.8)',
          fontFamily: 'Poppins, sans-serif',
          textShadow: '0 1px 2px rgba(0,0,0,0.3)',
        }}
      >
        Portfolio Admin
      </span>
    </div>
  );
}
