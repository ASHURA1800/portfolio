import type { ReactNode } from 'react';
import { LoginBackground } from './LoginBackground';

export interface LoginLayoutProps {
  hero: ReactNode;
  children: ReactNode;
}

/**
 * Pokemon-themed login shell with clean visual hierarchy.
 */
export function LoginLayout({ hero, children }: LoginLayoutProps) {
  return (
    <div className="relative min-h-screen flex overflow-hidden">
      {/* Enhanced background with Pokemon elements */}
      <LoginBackground />

      {/* Hero panel (left side) */}
      {hero}

      {/* Form panel (right side) */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 py-12 sm:px-8">
        {children}
      </div>
    </div>
  );
}
