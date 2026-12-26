'use client';

import type { ProjectStatus } from '@/types';
import { CrudToolbar, CrudSearch, CrudFilters } from '@/components/admin/crud';
import { Select } from '@/components/admin/ui/Select';

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'live', label: 'Live' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'archived', label: 'Archived' },
  { value: 'concept', label: 'Concept' },
];

export interface ProjectsToolbarProps {
  search: string;
  onSearchChange: (v: string) => void;
  status: ProjectStatus | '';
  onStatusChange: (v: ProjectStatus | '') => void;
}

/** Search + status filter over the already-loaded items array. */
export function ProjectsToolbar({
  search,
  onSearchChange,
  status,
  onStatusChange,
}: ProjectsToolbarProps) {
  return (
    <CrudToolbar
      search={
        <CrudSearch
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          onClear={() => onSearchChange('')}
          placeholder="Search projects…"
        />
      }
      filters={
        <CrudFilters>
          <Select
            value={status}
            onChange={(e) => onStatusChange(e.target.value as ProjectStatus | '')}
            options={STATUS_OPTIONS}
            size="sm"
            aria-label="Filter by status"
          />
        </CrudFilters>
      }
    />
  );
}
