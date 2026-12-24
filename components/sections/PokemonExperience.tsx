'use client';

import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';
import type { Experience } from '@/types';

interface PokemonExperienceProps {
  experience: Experience[];
}

export function PokemonExperience({ experience }: PokemonExperienceProps) {
  if (experience.length === 0) return null;

  return (
    <motion.section
      className="pokemon-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="pokemon-section-title">
        Journey Timeline (Experience)
      </h2>

      <div style={{ position: 'relative', paddingLeft: '2rem' }}>
        {/* Vertical line */}
        <div
          style={{
            position: 'absolute',
            left: '8px',
            top: 0,
            bottom: 0,
            width: '4px',
            background: 'linear-gradient(180deg, #ffd700 0%, #e74c3c 100%)',
            borderRadius: '2px'
          }}
        />

        {experience.map((exp, index) => {
          const startDate = new Date(exp.start_date);
          const endDate = exp.end_date ? new Date(exp.end_date) : null;
          const isCurrent = !endDate;

          const formatDate = (date: Date) => {
            return date.toLocaleDateString('en-US', {
              month: 'short',
              year: 'numeric'
            });
          };

          return (
            <motion.div
              key={exp.id}
              style={{
                position: 'relative',
                marginBottom: '2rem',
                paddingLeft: '2rem'
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            >
              {/* Dot on timeline */}
              <div
                style={{
                  position: 'absolute',
                  left: '-1.75rem',
                  top: '0.5rem',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: isCurrent 
                    ? 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)' 
                    : 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
                  border: '4px solid #2c3e50',
                  boxShadow: isCurrent 
                    ? '0 0 0 6px rgba(46,204,113,0.2)' 
                    : '0 0 0 6px rgba(255,215,0,0.2)'
                }}
              />

              {/* Card */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: '4px solid #2c3e50',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  color: 'white',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Top accent bar */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #ffd700, #ffed4e)'
                  }}
                />

                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  marginBottom: '0.25rem'
                }}>
                  {exp.role}
                </h3>

                <p style={{
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  marginBottom: '0.75rem',
                  opacity: 0.9
                }}>
                  {exp.company}
                </p>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '1rem',
                  fontSize: '0.9rem',
                  opacity: 0.8
                }}>
                  <Calendar size={16} />
                  <span>
                    {formatDate(startDate)} — {isCurrent ? 'Present' : formatDate(endDate!)}
                  </span>
                </div>

                {exp.description && (
                  <p style={{
                    lineHeight: 1.7,
                    opacity: 0.95,
                    marginBottom: exp.tech_stack && exp.tech_stack.length > 0 ? '1rem' : 0
                  }}>
                    {exp.description}
                  </p>
                )}

                {exp.tech_stack && exp.tech_stack.length > 0 && (
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    marginTop: '1rem'
                  }}>
                    {exp.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          background: 'rgba(255,255,255,0.2)',
                          border: '2px solid rgba(255,255,255,0.3)',
                          borderRadius: '20px',
                          padding: '0.25rem 0.75rem',
                          fontSize: '0.85rem',
                          fontWeight: 600
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
