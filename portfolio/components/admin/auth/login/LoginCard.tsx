'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface LoginCardProps {
  children: ReactNode;
}

/**
 * Pokemon Gameboy-inspired login card.
 * Features thick borders, clean structure, and authentic game UI feel.
 */
export function LoginCard({ children }: LoginCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : 'hidden'}
      animate="show"
      variants={reduceMotion ? undefined : {
        hidden: { opacity: 0, y: 24, scale: 0.96 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      className="w-full max-w-[440px]"
    >
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          background: '#ffffff',
          border: '4px solid #1a1a2e',
          boxShadow: `
            0 24px 48px rgba(26, 26, 46, 0.2),
            0 12px 24px rgba(26, 26, 46, 0.15),
            inset 0 1px 0 rgba(255, 255, 255, 0.8)
          `,
        }}
      >
        {/* Top accent bar - Pokéball style red/white/blue */}
        <div className="flex h-2">
          <div
            style={{
              flex: 1,
              background: 'linear-gradient(90deg, #e3350d 0%, #ff4d2a 100%)',
            }}
          />
          <div
            style={{
              flex: 1,
              background: 'linear-gradient(90deg, #f8f8f8 0%, #e8e8e8 100%)',
            }}
          />
          <div
            style={{
              flex: 1,
              background: 'linear-gradient(90deg, #3d7dca 0%, #2c6bb5 100%)',
            }}
          />
        </div>

        {/* Pokéball decorative element in top-right corner */}
        <div
          className="absolute top-6 right-6"
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'linear-gradient(180deg, #e3350d 0% 50%, #ffffff 50% 100%)',
            border: '3px solid #1a1a2e',
            boxShadow: '0 4px 12px rgba(227, 53, 13, 0.25)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: '#ffffff',
              border: '3px solid #1a1a2e',
            }}
          />
        </div>

        {/* Content area */}
        <div className="relative px-8 pt-8 pb-10">
          {children}
        </div>

        {/* Bottom border accent */}
        <div
          style={{
            height: 6,
            background: 'linear-gradient(90deg, #ffcb05 0%, #e3350d 50%, #3d7dca 100%)',
          }}
        />
      </div>
    </motion.div>
  );
}
