'use client';

import { motion } from 'motion/react';
import type { Skill } from '@/types';

interface PokemonSkillsProps {
  skills: Skill[];
}

export function PokemonSkills({ skills }: PokemonSkillsProps) {
  if (skills.length === 0) return null;

  // Group skills by category
  const categories = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    const cat = skill.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <motion.section
      className="pokemon-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="pokemon-section-title">
        Gym Badges (Skills)
      </h2>

      {Object.entries(categories).map(([category, categorySkills]) => (
        <div key={category} style={{ marginBottom: '2rem' }}>
          <h3 style={{ 
            fontSize: '1.3rem', 
            fontWeight: 700, 
            color: '#2c3e50',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            {category}
          </h3>

          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '0.75rem' 
          }}>
            {categorySkills.map((skill, index) => (
              <motion.div
                key={skill.id}
                className="pokemon-badge"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.3 + index * 0.05,
                  type: 'spring',
                  stiffness: 200,
                  damping: 20
                }}
              >
                <span>⭐</span>
                <span>{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </motion.section>
  );
}
