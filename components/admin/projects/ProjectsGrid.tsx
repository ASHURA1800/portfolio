import type { Project } from '@/types';
import { ProjectCard } from './ProjectCard';

export interface ProjectsGridProps {
  projects: Project[];
  onEdit: (p: Project) => void;
  onDelete: (p: Project) => void;
  onToggleFeatured: (p: Project) => void;
  onMove: (p: Project, direction: -1 | 1) => void;
}

/** Card grid for the projects collection. */
export function ProjectsGrid({ projects, onEdit, onDelete, onToggleFeatured, onMove }: ProjectsGridProps) {
  return (
    <div className="pkmn-grid">
      {projects.map((p) => (
        <ProjectCard
          key={p.id}
          project={p}
          onEdit={() => onEdit(p)}
          onDelete={() => onDelete(p)}
          onToggleFeatured={() => onToggleFeatured(p)}
          onMoveUp={() => onMove(p, -1)}
          onMoveDown={() => onMove(p, 1)}
        />
      ))}
    </div>
  );
}
