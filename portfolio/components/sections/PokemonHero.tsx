'use client';

import { motion } from 'motion/react';
import type { Profile, Social } from '@/types';

interface PokemonHeroProps {
  profile: Profile;
  socials: Social[];
}

export function PokemonHero({ profile }: PokemonHeroProps) {
  const displayName = profile.name || profile.username || 'Trainer';

  return (
    <motion.section
      className="pokemon-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="pokemon-section-title">
        Welcome to My World!
      </h2>

      <div style={{ fontSize: '1.1rem', lineHeight: 1.8, color: '#2c3e50' }}>
        <p style={{ marginBottom: '1rem' }}>
          Hey! I&apos;m <strong>{displayName}</strong>, a passionate developer on a quest to build amazing digital experiences.
        </p>

        {profile.bio && (
          <p style={{ marginBottom: '1rem' }}>
            {profile.bio}
          </p>
        )}

        {profile.about?.journey && (
          <p style={{ marginBottom: '1rem' }}>
            {profile.about.journey}
          </p>
        )}

        {profile.about?.currentFocus && (
          <div style={{ 
            background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)', 
            padding: '1.5rem', 
            borderRadius: '12px',
            border: '3px solid #2c3e50',
            marginTop: '1.5rem'
          }}>
            <strong style={{ display: 'block', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
              🎯 Current Mission:
            </strong>
            <p style={{ margin: 0 }}>
              {profile.about.currentFocus}
            </p>
          </div>
        )}
      </div>
    </motion.section>
  );
}
