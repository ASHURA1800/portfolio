import type { ReactNode } from 'react';
import { LoginBackground } from './LoginBackground';

export interface LoginLayoutProps {
  hero: ReactNode;
  children: ReactNode;
}

/**
 * Enhanced Pokémon-themed login shell with better visual depth and hierarchy.
 */
export function LoginLayout({ hero, children }: LoginLayoutProps) {
  return (
    <div className="relative min-h-screen flex overflow-hidden">
      {/* Enhanced background with more visual elements */}
      <LoginBackground />

      {/* Hero panel */}
      {hero}

      {/* Form panel */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-12 sm:px-8">
        {children}
      </div>
    </div>
  );
}
