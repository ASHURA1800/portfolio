'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface LoginCardProps {
  children: ReactNode;
}

/**
 * Ultra-polished trainer card style shell for the login form.
 * Features glassmorphism, subtle animations, and Pokemon-themed accents.
 */
export function LoginCard({ children }: LoginCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : 'hidden'}
      animate="show"
      variants={reduceMotion ? undefined : {
        hidden: { opacity: 0, y: 20, scale: 0.95 },
        show: { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          transition: { 
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1]
          }
        }
      }}
      className="w-full max-w-md"
    >
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(24px)',
          boxShadow: `
            0 24px 64px rgba(0, 0, 0, 0.15),
            0 0 0 1px rgba(255, 255, 255, 0.6) inset,
            0 -2px 0 rgba(255, 255, 255, 0.8) inset
          `,
        }}
      >
        {/* Top accent bar (Pokéball red) */}
        <div
          className="absolute top-0 left-0 right-0 h-1.5"
          style={{
            background: 'linear-gradient(90deg, #e3350d 0%, #ff4d2a 50%, #e3350d 100%)',
          }}
        />
        
        {/* Decorative corner badges */}
        <div className="absolute top-6 right-6 opacity-10">
          <svg width="40" height="40" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#e3350d" strokeWidth="3" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="#e3350d" strokeWidth="2" />
            <circle cx="50" cy="50" r="15" fill="#e3350d" />
          </svg>
        </div>
        
        {/* Content */}
        <div className="relative p-10">
          {children}
        </div>

        {/* Bottom accent (subtle) */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1 opacity-30"
          style={{
            background: 'linear-gradient(90deg, transparent, #3d7dca, transparent)',
          }}
        />
        
        {/* Subtle pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(227,53,13,0.3) 10px, rgba(227,53,13,0.3) 11px)
            `,
          }}
        />
      </div>
    </motion.div>
  );
}
