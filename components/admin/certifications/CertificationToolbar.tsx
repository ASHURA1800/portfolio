'use client';

import { CrudToolbar } from '@/components/admin/crud/CrudToolbar';
import { CrudSearch } from '@/components/admin/crud/CrudSearch';

interface CertificationToolbarProps {
  search: string;
  onSearch: (v: string) => void;
}

/** Search bar for the certifications grid. */
export function CertificationToolbar({ search, onSearch }: CertificationToolbarProps) {
  return (
    <div className="mb-5">
      <CrudToolbar
        search={<CrudSearch value={search} onChange={(e) => onSearch(e.target.value)} onClear={() => onSearch('')} placeholder="Search certifications…" />}
      />
    </div>
  );
}
