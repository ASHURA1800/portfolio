'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1] as const;

export interface LoginHeroProps {
  children: ReactNode;
}

/**
 * Pokémon-themed left panel shell.
 * Transparent (the unified background is handled by LoginLayout) so the
 * drifting clouds + gradient show through. The branding content gets a
 * subtle fade/rise entrance, skipped for reduced-motion users.
 */
export function LoginHero({ children }: LoginHeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative z-10 flex-1 hidden lg:flex items-center justify-center p-16 overflow-hidden">
      <motion.div
        className="relative z-10"
        initial={reduceMotion ? false : { opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
