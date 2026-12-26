import Image from 'next/image';
import type { Project } from '@/types';
import { ProjectActions } from './ProjectActions';

export interface ProjectCardProps {
  project: Project;
  onEdit: () => void;
  onDelete: () => void;
  onToggleFeatured: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

const STATUS_COLORS: Record<Project['status'], string> = {
  live: 'pkmn-type--grass',
  'in-progress': 'pkmn-type--electric',
  archived: 'pkmn-type--normal',
  concept: 'pkmn-type--psychic',
};

/** Grid-view card for one project — styled as a Pokédex entry. */
export function ProjectCard({ project, onEdit, onDelete, onToggleFeatured, onMoveUp, onMoveDown }: ProjectCardProps) {
  return (
    <div className="pkmn-dex-entry" style={{ position: 'relative' }}>
      {/* Dex number badge */}
      <span className="pkmn-dex-number">
        #{String(project.order_index + 1).padStart(3, '0')}
      </span>

      {/* Featured badge */}
      {project.featured && <span className="pkmn-featured">★ Featured</span>}

      {/* Image frame */}
      <div className="pkmn-image-frame" style={{ height: '140px' }}>
        {project.image ? (
          <Image 
            src={project.image} 
            alt={project.title}
            width={400}
            height={140}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div className="pkmn-image-placeholder">
            <span style={{ fontSize: '2rem', opacity: 0.3 }}>📁</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '1rem' }}>
        {/* Header with title and status */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <h3 style={{ 
            fontFamily: 'Poppins, sans-serif',
            fontSize: '0.9375rem',
            fontWeight: 600,
            color: 'var(--pkmn-border)',
            margin: 0,
            lineHeight: 1.3
          }}>
            {project.title}
          </h3>
          <span className={`pkmn-type ${STATUS_COLORS[project.status]}`} style={{ fontSize: '0.625rem', padding: '0.125rem 0.5rem' }}>
            {project.status}
          </span>
        </div>

        {/* Category and year */}
        <p style={{ 
          fontSize: '0.75rem',
          color: 'rgba(26, 26, 46, 0.5)',
          margin: '0 0 0.75rem 0'
        }}>
          {project.category ?? 'Uncategorised'}
          {project.year ? ` · ${project.year}` : ''}
        </p>

        {/* Tech stack chips */}
        {project.tech_stack?.length > 0 && (
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '0.25rem',
            marginBottom: '0.75rem',
            paddingBottom: '0.75rem',
            borderBottom: '1px dashed rgba(26, 26, 46, 0.1)'
          }}>
            {project.tech_stack.slice(0, 4).map((tech) => (
              <span key={tech} className="pkmn-chip" style={{ fontSize: '0.625rem', padding: '0.125rem 0.375rem' }}>
                {tech}
              </span>
            ))}
            {project.tech_stack.length > 4 && (
              <span className="pkmn-chip" style={{ fontSize: '0.625rem', padding: '0.125rem 0.375rem' }}>
                +{project.tech_stack.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Actions row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '0.375rem' }}>
            {project.github_url && (
              <a 
                href={project.github_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="pkmn-btn pkmn-btn--sm pkmn-btn--ghost"
                style={{ textDecoration: 'none' }}
              >
                GitHub
              </a>
            )}
            {project.live_url && (
              <a 
                href={project.live_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="pkmn-btn pkmn-btn--sm pkmn-btn--primary"
                style={{ textDecoration: 'none' }}
              >
                Live
              </a>
            )}
          </div>
          <ProjectActions
            featured={project.featured}
            onToggleFeatured={onToggleFeatured}
            onEdit={onEdit}
            onDelete={onDelete}
            onMoveUp={onMoveUp}
            onMoveDown={onMoveDown}
          />
        </div>
      </div>
    </div>
  );
}
