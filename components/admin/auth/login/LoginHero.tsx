'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1] as const;

export interface LoginHeroProps {
  children: ReactNode;
}

/**
 * Pokémon-themed left panel with clean visual hierarchy.
 */
export function LoginHero({ children }: LoginHeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative z-10 flex-1 hidden lg:flex items-center justify-center px-12 py-16 overflow-hidden">
      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={reduceMotion ? false : { opacity: 0, x: -32, scale: 0.95 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
