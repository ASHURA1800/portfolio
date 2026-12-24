'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { modalSurface } from '@/components/admin/ui/motion-presets';

export interface LoginCardProps {
  children: ReactNode;
}

/**
 * Enhanced trainer card style shell for the login form.
 * Better visual depth with glassmorphism and subtle animations.
 */
export function LoginCard({ children }: LoginCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : 'hidden'}
      animate="show"
      variants={reduceMotion ? undefined : modalSurface}
      className="w-full max-w-md"
    >
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          background: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(20px)',
          boxShadow: `
            0 24px 64px rgba(0,0,0,0.15),
            0 0 0 1px rgba(255,255,255,0.6) inset,
            0 -2px 0 rgba(255,255,255,0.8) inset
          `,
        }}
      >
        {/* Top accent bar (Pokéball red) */}
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{
            background: 'linear-gradient(90deg, #e3350d 0%, #ff4d2a 50%, #e3350d 100%)',
          }}
        />
        
        {/* Content */}
        <div className="p-10">
          {children}
        </div>

        {/* Bottom accent (subtle) */}
        <div
          className="absolute bottom-0 left-0 right-0 h-0.5 opacity-30"
          style={{
            background: 'linear-gradient(90deg, transparent, #3d7dca, transparent)',
          }}
        />
      </div>
    </motion.div>
  );
}
