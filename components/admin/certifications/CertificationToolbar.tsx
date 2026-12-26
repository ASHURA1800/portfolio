'use client';

import { CrudToolbar } from '@/components/admin/crud/CrudToolbar';
import { CrudSearch } from '@/components/admin/crud/CrudSearch';
import { CrudFilters } from '@/components/admin/crud/CrudFilters';
import { FilterChip } from '@/components/admin/crud/FilterChip';

export type FilterOption = 'all' | 'featured';

interface CertificationToolbarProps {
  search: string;
  onSearch: (v: string) => void;
  filter: FilterOption;
  onFilter: (v: FilterOption) => void;
  total: number;
  visible: number;
}

/** Search + featured filter for the certifications grid. */
export function CertificationToolbar({ search, onSearch, filter, onFilter, total, visible }: CertificationToolbarProps) {
  return (
    <div className="mb-5">
      <CrudToolbar
        search={<CrudSearch value={search} onChange={(e) => onSearch(e.target.value)} onClear={() => onSearch('')} placeholder="Search certifications…" />}
        filters={
          <CrudFilters>
            <FilterChip active={filter === 'all'} onClick={() => onFilter('all')}>All</FilterChip>
            <FilterChip active={filter === 'featured'} onClick={() => onFilter('featured')}>Featured</FilterChip>
          </CrudFilters>
        }
      />
      {(search.trim() || filter !== 'all') && (
        <p className="text-xs text-[var(--color-faint)] mt-2">{visible} of {total} shown</p>
      )}
    </div>
  );
}
