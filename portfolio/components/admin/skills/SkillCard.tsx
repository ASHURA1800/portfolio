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

  // Map categories to Pokemon types for visual variety
  const typeMap: Record<string, string> = {
    'Frontend': 'pkmn-type--electric',
    'Backend': 'pkmn-type--fire',
    'Database': 'pkmn-type--water',
    'DevOps': 'pkmn-type--steel',
    'Mobile': 'pkmn-type--grass',
    'Design': 'pkmn-type--fairy',
    'Other': 'pkmn-type--normal',
  };
  const typeClass = typeMap[skill.category] || 'pkmn-type--normal';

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
        <div className="flex items-center gap-2 min-w-0">
          {skill.icon && (
            <span className="text-xl flex-shrink-0">{skill.icon}</span>
          )}
          <h3 className="pkmn-stat-name truncate m-0">
            {skill.name}
          </h3>
        </div>
        <div className="flex gap-1 flex-shrink-0">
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
      <div className="mb-3">
        <span className={`pkmn-type ${typeClass}`}>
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
        <div className="pkmn-stat-row">
          <span className="pkmn-stat-name">EXP</span>
          <span className="text-sm font-semibold text-[var(--pkmn-border)]">
            {skill.years}
          </span>
        </div>
      )}

      {/* Context */}
      {skill.context && (
        <p className="text-xs text-[rgba(26,26,46,0.6)] mt-2 leading-relaxed line-clamp-2">
          {skill.context}
        </p>
      )}
    </motion.div>
  );
}
