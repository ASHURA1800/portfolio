import type { ReactNode } from 'react';

export interface LoginLayoutProps {
  hero: ReactNode;
  children: ReactNode;
}

/**
 * Pokémon-themed login shell.
 * - Unified sky→grass gradient + drifting clouds across the whole page.
 * - Hero panel hidden below lg (handled inside LoginHero itself).
 * - Form panel centered on mobile, full-viewport background visible.
 */
export function LoginLayout({ hero, children }: LoginLayoutProps) {
  return (
    <div
      className="relative min-h-screen flex overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #cdeaf8 0%, #dceff3 30%, #e8f2ec 52%, #dcecd4 74%, #c7e2bb 100%)',
      }}
    >
      {/* Drifting cloud layer shared across the whole page */}
      <div className="admin-clouds" aria-hidden="true">
        <span className="admin-cloud c1" />
        <span className="admin-cloud c2" />
        <span className="admin-cloud c3" />
        <span className="admin-cloud c4" />
      </div>

      {/* Hero panel */}
      {hero}

      {/* Form panel */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-12 sm:px-8">
        {children}
      </div>
    </div>
  );
}
