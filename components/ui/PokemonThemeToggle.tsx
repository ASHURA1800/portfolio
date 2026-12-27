'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';

/** Light/dark switch styled for the Pokémon public pages. */
export function PokemonThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      onClick={(e) => {
        // The home intro navigates on click; the toggle must not trigger it.
        e.stopPropagation();
        toggleTheme();
      }}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      className={`pdx-theme-toggle ${className}`.trim()}
    >
      {isDark ? <Sun size={17} /> : <Moon size={17} />}
      <span>{isDark ? 'Light' : 'Dark'}</span>
    </button>
  );
}
