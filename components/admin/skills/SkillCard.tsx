'use client';

import { motion } from 'motion/react';
import { ChevronDown, ChevronUp, Pencil, Trash2 } from 'lucide-react';
import type { Skill } from '@/types';
import { staggerItem } from '@/components/admin/ui/motion-presets';
import { SkillLogo } from '@/components/ui/SkillLogo';

interface SkillCardProps {
  skill: Skill;
  onEdit: (s: Skill) => void;
  onDelete: (s: Skill) => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
}

const TYPE_STYLE: Record<string, { bg: string; color: string }> = {
  Frontend: { bg: 'var(--pkmn-electric)', color: '#1a1a2e' },
  Backend: { bg: 'var(--pkmn-fire)', color: '#fff' },
  AI: { bg: 'var(--pkmn-gold)', color: '#1a1a2e' },
  Database: { bg: 'var(--pkmn-water)', color: '#fff' },
  DevOps: { bg: 'var(--pkmn-steel)', color: '#1a1a2e' },
  Tools: { bg: 'var(--pkmn-normal)', color: '#1a1a2e' },
};

const FALLBACK_BADGE = { bg: 'var(--pkmn-normal)', color: '#1a1a2e' };

/** Single skill card — name, category, and actions only. */
export function SkillCard({ skill, onEdit, onDelete, onMoveUp, onMoveDown }: SkillCardProps) {
  const badge = TYPE_STYLE[skill.category] ?? FALLBACK_BADGE;

  return (
    <motion.div
      layout
      variants={staggerItem}
      initial="hidden"
      animate="show"
      exit="exit"
      style={{
        background: '#fffef7',
        border: '3px solid #1a1a2e',
        borderRadius: '16px',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '6px 6px 0 rgba(26, 26, 46, 0.2)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '6px',
        background: 'linear-gradient(90deg, var(--pkmn-red), var(--pkmn-gold), var(--pkmn-blue))',
      }} />

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        marginBottom: '14px',
        paddingBottom: '12px',
        paddingTop: '6px',
        borderBottom: '2px dashed rgba(26, 26, 46, 0.15)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <span style={{
            width: '32px',
            height: '32px',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#1a1a2e',
          }}>
            <SkillLogo icon={skill.icon} name={skill.name} size={26} />
          </span>
          <h3 style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '16px',
            fontWeight: 700,
            color: '#1a1a2e',
            margin: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {skill.name}
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
          {onMoveUp && (
            <button
              type="button"
              onClick={onMoveUp}
              style={{ width: '32px', height: '32px', borderRadius: '8px', border: '2px solid #1a1a2e', background: '#fffef7', color: '#1a1a2e', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              aria-label="Move up"
              title="Move up"
            >
              <ChevronUp size={14} />
            </button>
          )}
          {onMoveDown && (
            <button
              type="button"
              onClick={onMoveDown}
              style={{ width: '32px', height: '32px', borderRadius: '8px', border: '2px solid #1a1a2e', background: '#fffef7', color: '#1a1a2e', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              aria-label="Move down"
              title="Move down"
            >
              <ChevronDown size={14} />
            </button>
          )}
          <button
            type="button"
            onClick={() => onEdit(skill)}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              border: '2px solid #1a1a2e',
              background: 'linear-gradient(135deg, var(--pkmn-blue), var(--pkmn-water))',
              color: '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Edit skill"
            title="Edit"
          >
            <Pencil size={14} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(skill)}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              border: '2px solid #1a1a2e',
              background: 'linear-gradient(135deg, var(--pkmn-red), var(--pkmn-fire))',
              color: '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Delete skill"
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <span style={{
        display: 'inline-block',
        padding: '4px 12px',
        borderRadius: '999px',
        fontSize: '11px',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        border: '2px solid #1a1a2e',
        background: badge.bg,
        color: badge.color,
      }}>
        {skill.category}
      </span>
    </motion.div>
  );
}
