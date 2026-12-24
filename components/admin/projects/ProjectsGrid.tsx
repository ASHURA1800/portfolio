import type { Project } from '@/types';
import { ProjectCard } from './ProjectCard';
import { ProjectActions } from './ProjectActions';

export interface ProjectsGridProps {
  projects: Project[];
  view: 'grid' | 'list';
  onEdit: (p: Project) => void;
  onDelete: (p: Project) => void;
  onToggleFeatured: (p: Project) => void;
}

const STATUS_COLORS: Record<Project['status'], string> = {
  live: 'pkmn-type--grass',
  'in-progress': 'pkmn-type--electric',
  archived: 'pkmn-type--normal',
  concept: 'pkmn-type--psychic',
};

/** Card/list toggle for the projects collection — same data, two layouts.
 *  Uses Pokemon-themed styling for both views. */
export function ProjectsGrid({ projects, view, onEdit, onDelete, onToggleFeatured }: ProjectsGridProps) {
  if (view === 'grid') {
    return (
      <div className="pkmn-grid">
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            onEdit={() => onEdit(p)}
            onDelete={() => onDelete(p)}
            onToggleFeatured={() => onToggleFeatured(p)}
          />
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {projects.map((p) => (
        <div key={p.id} className="pkmn-card" style={{ padding: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ 
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                  color: 'var(--pkmn-border)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>
                  {p.title}
                </span>
                <span className={`pkmn-type ${STATUS_COLORS[p.status]}`} style={{ fontSize: '0.625rem', padding: '0.125rem 0.5rem' }}>
                  {p.status}
                </span>
                {p.featured && (
                  <span className="pkmn-type pkmn-type--electric" style={{ fontSize: '0.625rem', padding: '0.125rem 0.5rem' }}>
                    ★ Featured
                  </span>
                )}
              </div>
              <div style={{ 
                fontSize: '0.75rem', 
                color: 'rgba(26, 26, 46, 0.5)', 
                marginTop: '0.25rem',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}>
                {p.category ?? 'Uncategorised'} {p.year ? `· ${p.year}` : ''} {p.slug ? `· /${p.slug}` : ''}
              </div>
            </div>
            <ProjectActions
              featured={p.featured}
              onToggleFeatured={() => onToggleFeatured(p)}
              onEdit={() => onEdit(p)}
              onDelete={() => onDelete(p)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
