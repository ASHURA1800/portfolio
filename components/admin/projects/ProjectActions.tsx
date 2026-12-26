import { Star, Pencil, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import { IconButton } from '@/components/admin/ui/IconButton';
import { cn } from '@/lib/utils';

export interface ProjectActionsProps {
  featured: boolean;
  onToggleFeatured: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
}

export function ProjectActions({ featured, onToggleFeatured, onEdit, onDelete, onMoveUp, onMoveDown }: ProjectActionsProps) {
  return (
    <div className="flex items-center gap-1 shrink-0">
      {onMoveUp && <IconButton label="Move up" icon={<ChevronUp size={15} />} onClick={onMoveUp} variant="ghost" />}
      {onMoveDown && <IconButton label="Move down" icon={<ChevronDown size={15} />} onClick={onMoveDown} variant="ghost" />}
      <IconButton
        label={featured ? 'Unfeature' : 'Feature'}
        icon={<Star size={15} className={cn(featured && 'fill-current')} />}
        onClick={onToggleFeatured}
        variant="ghost"
        className={featured ? 'text-[var(--color-accent-400)]' : undefined}
        aria-pressed={featured}
      />
      <IconButton label="Edit" icon={<Pencil size={15} />} onClick={onEdit} variant="ghost" />
      <IconButton label="Delete" icon={<Trash2 size={15} />} onClick={onDelete} variant="danger" />
    </div>
  );
}
