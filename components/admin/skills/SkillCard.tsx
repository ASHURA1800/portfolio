'use client';

import { motion } from 'motion/react';
import { ChevronDown, ChevronUp, Pencil, Trash2 } from 'lucide-react';
import type { Skill } from '@/types';
import { staggerItem } from '@/components/admin/ui/motion-presets';

interface SkillCardProps {
  skill: Skill;
  onEdit: (s: Skill) => void;
  onDelete: (s: Skill) => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  index: number;
}

/** Single skill card styled as a Pokemon trading card. */
export function SkillCard({ skill, onEdit, onDelete, onMoveUp, onMoveDown }: SkillCardProps) {
  const proficiency = skill.proficiency;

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
      {/* Top accent stripe (like Pokemon card) */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '6px',
        background: 'linear-gradient(90deg, var(--pkmn-red), var(--pkmn-gold), var(--pkmn-blue))',
      }} />

      {/* Header with skill icon and actions */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '16px',
        paddingBottom: '12px',
        borderBottom: '2px dashed rgba(26, 26, 46, 0.15)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          {skill.icon && (
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--pkmn-red) 0%, var(--pkmn-fire) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              border: '2px solid #1a1a2e',
              flexShrink: 0,
            }}>
              {skill.icon}
            </div>
          )}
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
              transition: 'transform 0.15s ease',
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
              transition: 'transform 0.15s ease',
            }}
            aria-label="Delete skill"
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Category badge */}
      <div style={{ marginBottom: '16px' }}>
        <span style={{
          display: 'inline-block',
          padding: '4px 12px',
          borderRadius: '999px',
          fontSize: '11px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          border: '2px solid #1a1a2e',
          background: typeClass.includes('electric') ? 'var(--pkmn-electric)' : 
                     typeClass.includes('fire') ? 'var(--pkmn-fire)' :
                     typeClass.includes('water') ? 'var(--pkmn-water)' :
                     typeClass.includes('steel') ? 'var(--pkmn-steel)' :
                     typeClass.includes('grass') ? 'var(--pkmn-grass)' :
                     typeClass.includes('fairy') ? 'var(--pkmn-fairy)' :
                     'var(--pkmn-normal)',
          color: typeClass.includes('electric') || typeClass.includes('ground') ? '#1a1a2e' : '#fff',
        }}>
          {skill.category}
        </span>
      </div>

      {/* HP Bar for proficiency */}
      <div style={{ marginBottom: '12px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '6px',
        }}>
          <span style={{
            fontSize: '10px',
            fontWeight: 700,
            color: '#1a1a2e',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}>
            Proficiency
          </span>
          <span style={{
            fontSize: '14px',
            fontWeight: 700,
            color: '#1a1a2e',
            fontFamily: 'Poppins, sans-serif',
          }}>
            {proficiency}%
          </span>
        </div>
        <div style={{
          height: '12px',
          background: 'rgba(26, 26, 46, 0.1)',
          borderRadius: '999px',
          border: '2px solid #1a1a2e',
          overflow: 'hidden',
        }}>
          <div 
            style={{
              height: '100%',
              width: `${proficiency}%`,
              borderRadius: '999px',
              background: proficiency >= 70 
                ? 'linear-gradient(90deg, var(--pkmn-grass), #90d878)' 
                : proficiency >= 40 
                  ? 'linear-gradient(90deg, var(--pkmn-electric), #f8e078)' 
                  : 'linear-gradient(90deg, var(--pkmn-fire), #f8a878)',
              transition: 'width 0.4s ease',
            }}
          />
        </div>
      </div>

      {/* Years experience */}
      {skill.years && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '8px 0',
          borderTop: '1px dashed rgba(26, 26, 46, 0.1)',
        }}>
          <span style={{
            fontSize: '10px',
            fontWeight: 700,
            color: '#6c7791',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}>
            Experience
          </span>
          <span style={{
            fontSize: '13px',
            fontWeight: 600,
            color: '#1a1a2e',
          }}>
            {skill.years}
          </span>
        </div>
      )}

      {/* Context */}
      {skill.context && (
        <p style={{
          fontSize: '12px',
          color: 'rgba(26, 26, 46, 0.6)',
          marginTop: '8px',
          lineHeight: 1.5,
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
        }}>
          {skill.context}
        </p>
      )}
    </motion.div>
  );
}
