'use client';

import { ChevronDown, ChevronUp, ExternalLink, Pencil, Trash2 } from 'lucide-react';
import type { Certification } from '@/types';

interface CertificationGridProps {
  certs: Certification[];
  onEdit: (c: Certification) => void;
  onDelete: (c: Certification) => void;
  onPreview: (c: Certification) => void;
  onMove: (c: Certification, direction: -1 | 1) => void;
}

/** Card grid for certifications — styled as Pokemon gym badges. */
export function CertificationGrid({ certs, onEdit, onDelete, onPreview, onMove }: CertificationGridProps) {
  if (certs.length === 0) {
    return (
      <div className="pkmn-empty">
        <div className="pkmn-empty-icon">🏆</div>
        <div className="pkmn-empty-title">No certifications</div>
        <div className="pkmn-empty-desc">Add your first certification to populate the public section.</div>
      </div>
    );
  }

  return (
    <div className="pkmn-grid">
      {certs.map((c) => {
        return (
          <div key={c.id} className="pkmn-card">
            {/* Header with gym badge and actions */}
            <div className="pkmn-card-header">
              <button
                type="button"
                onClick={() => onPreview(c)}
                className="pkmn-gym-badge"
                aria-label="Preview badge"
                style={{ 
                  background: 'linear-gradient(135deg, #fffef7, #f0ece0)',
                  cursor: 'pointer'
                }}
              >
                {c.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={c.image}
                    alt={c.title}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '4px' }}
                  />
                ) : (
                  <span style={{ fontSize: '1.25rem' }}>{c.icon}</span>
                )}
              </button>
              <div style={{ display: 'flex', gap: '0.25rem' }}>
                <button
                  type="button"
                  onClick={() => onMove(c, -1)}
                  className="pkmn-btn pkmn-btn--icon pkmn-btn--ghost"
                  aria-label="Move up"
                  title="Move up"
                >
                  <ChevronUp size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onMove(c, 1)}
                  className="pkmn-btn pkmn-btn--icon pkmn-btn--ghost"
                  aria-label="Move down"
                  title="Move down"
                >
                  <ChevronDown size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onEdit(c)}
                  className="pkmn-btn pkmn-btn--icon pkmn-btn--ghost"
                  aria-label="Edit"
                  title="Edit"
                >
                  <Pencil size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(c)}
                  className="pkmn-btn pkmn-btn--icon pkmn-btn--ghost"
                  aria-label="Delete"
                  title="Delete"
                  style={{ color: 'var(--pkmn-fire)' }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            {/* Uploaded certificate image — shown in full, never cropped */}
            {c.image && (
              <button
                type="button"
                onClick={() => onPreview(c)}
                aria-label={`Preview ${c.title}`}
                style={{
                  display: 'block', width: '100%', padding: 0, marginBottom: '0.75rem',
                  border: '1px solid rgba(43, 53, 96, 0.1)', borderRadius: '12px',
                  overflow: 'hidden', background: '#f6f8fa', cursor: 'zoom-in',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt={c.title}
                  style={{ display: 'block', width: '100%', height: '140px', objectFit: 'contain' }}
                />
              </button>
            )}

            {/* Title and issuer */}
            <h3 style={{ 
              fontFamily: 'Poppins, sans-serif',
              fontSize: '0.9375rem',
              fontWeight: 600,
              color: 'var(--pkmn-border)',
              lineHeight: 1.3,
              margin: '0 0 0.25rem 0'
            }}>
              {c.title}
            </h3>
            <p style={{ 
              fontSize: '0.75rem', 
              color: 'rgba(26, 26, 46, 0.6)', 
              margin: '0 0 0.5rem 0' 
            }}>
              {c.issuer}
            </p>

            {/* Status badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
              {c.issued_date && (
                <span style={{ fontSize: '0.625rem', color: 'rgba(26, 26, 46, 0.5)' }}>
                  {c.issued_date}
                </span>
              )}
            </div>

            {/* Skills chips */}
            {c.skills?.length > 0 && (
              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '0.25rem', 
                marginTop: '0.5rem',
                paddingTop: '0.5rem',
                borderTop: '1px dashed rgba(26, 26, 46, 0.1)'
              }}>
                {c.skills.slice(0, 4).map((s) => (
                  <span key={s} className="pkmn-chip" style={{ fontSize: '0.625rem', padding: '0.125rem 0.375rem' }}>
                    {s}
                  </span>
                ))}
                {c.skills.length > 4 && (
                  <span className="pkmn-chip" style={{ fontSize: '0.625rem', padding: '0.125rem 0.375rem' }}>
                    +{c.skills.length - 4}
                  </span>
                )}
              </div>
            )}

            {/* Credential link */}
            {c.credential_url && (
              <a
                href={c.credential_url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ 
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.375rem',
                  fontSize: '0.75rem',
                  color: 'var(--pkmn-blue)',
                  textDecoration: 'none',
                  marginTop: '0.75rem',
                  fontWeight: 500
                }}
              >
                <ExternalLink size={12} />
                View credential
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
}
