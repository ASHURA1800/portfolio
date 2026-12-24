'use client';

import { motion } from 'motion/react';
import { Pencil, Trash2 } from 'lucide-react';
import type { Skill } from '@/types';
import { staggerItem } from '@/components/admin/ui/motion-presets';

interface SkillCardProps {
  skill: Skill;
  onEdit: (s: Skill) => void;
  onDelete: (s: Skill) => void;
  index: number;
}

/** Single skill card styled as a Pokemon trading card. */
export function SkillCard({ skill, onEdit, onDelete }: SkillCardProps) {
  const proficiency = skill.proficiency;
  const hpClass = proficiency >= 70 ? 'pkmn-hp-fill--high' : proficiency >= 40 ? 'pkmn-hp-fill--mid' : 'pkmn-hp-fill--low';

  return (
    <motion.div
      layout
      variants={staggerItem}
      initial="hidden"
      animate="show"
      exit="exit"
      className="pkmn-card"
    >
      {/* Header with skill icon and actions */}
      <div className="pkmn-card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
          {skill.icon && (
            <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{skill.icon}</span>
          )}
          <h3 style={{ 
            fontFamily: 'Poppins, sans-serif', 
            fontWeight: 600, 
            fontSize: '0.9375rem',
            color: 'var(--pkmn-border)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            margin: 0
          }}>
            {skill.name}
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '0.25rem', flexShrink: 0 }}>
          <button
            type="button"
            onClick={() => onEdit(skill)}
            className="pkmn-btn pkmn-btn--icon pkmn-btn--ghost"
            aria-label="Edit skill"
            title="Edit"
          >
            <Pencil size={14} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(skill)}
            className="pkmn-btn pkmn-btn--icon pkmn-btn--ghost"
            aria-label="Delete skill"
            title="Delete"
            style={{ color: 'var(--pkmn-fire)' }}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Category badge */}
      <div style={{ marginBottom: '0.75rem' }}>
        <span className="pkmn-type pkmn-type--electric">
          {skill.category}
        </span>
      </div>

      {/* HP Bar for proficiency */}
      <div className="pkmn-hp-bar">
        <span className="pkmn-hp-label">LVL</span>
        <div className="pkmn-hp-track">
          <div 
            className={`pkmn-hp-fill ${hpClass}`}
            style={{ width: `${proficiency}%` }}
          />
        </div>
        <span className="pkmn-hp-value">{proficiency}</span>
      </div>

      {/* Years experience */}
      {skill.years && (
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginTop: '0.75rem',
          paddingTop: '0.75rem',
          borderTop: '1px dashed rgba(26, 26, 46, 0.1)'
        }}>
          <span style={{ fontSize: '0.75rem', color: 'rgba(26, 26, 46, 0.5)' }}>Experience</span>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--pkmn-border)' }}>
            {skill.years}
          </span>
        </div>
      )}

      {/* Context */}
      {skill.context && (
        <p style={{ 
          fontSize: '0.75rem', 
          color: 'rgba(26, 26, 46, 0.6)',
          marginTop: '0.5rem',
          lineHeight: 1.4,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {skill.context}
        </p>
      )}
    </motion.div>
  );
}
