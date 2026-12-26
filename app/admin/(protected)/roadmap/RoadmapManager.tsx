'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ChevronDown, ChevronUp, ListTodo, Pencil, Plus, Trash2 } from 'lucide-react';
import type { RoadmapItem, RoadmapStatus, RoadmapPriority } from '@/types';
import { CrudPage } from '@/components/admin/crud/CrudPage';
import { CrudHeader } from '@/components/admin/crud/CrudHeader';
import { CrudToolbar } from '@/components/admin/crud/CrudToolbar';
import { CrudSearch } from '@/components/admin/crud/CrudSearch';
import { CrudFilters } from '@/components/admin/crud/CrudFilters';
import { CrudEmptyState } from '@/components/admin/crud/CrudEmptyState';
import { CrudListItem } from '@/components/admin/crud/CrudListItem';
import { FilterChip } from '@/components/admin/crud/FilterChip';
import { Button } from '@/components/admin/ui/Button';
import { IconButton } from '@/components/admin/ui/IconButton';
import { Input } from '@/components/admin/ui/Input';
import { Select } from '@/components/admin/ui/Select';
import { Badge, type BadgeTone } from '@/components/admin/ui/Badge';
import { Alert } from '@/components/admin/ui/Alert';
import { fadeIn, staggerContainer } from '@/components/admin/ui/motion-presets';
import { useToast } from '@/components/admin/ui/Toast';
import { DeleteDialog } from '@/components/admin/ui/ConfirmDialog';
import { adminFetch, SessionExpiredError } from '@/lib/admin/admin-fetch';
import { moveItemUpDown, sortedByOrder } from '@/lib/admin/reorder';

const STATUSES: RoadmapStatus[] = ['planned', 'in-progress', 'done'];
const STATUS_TONE: Record<RoadmapStatus, BadgeTone> = { planned: 'neutral', 'in-progress': 'info', done: 'success' };

interface FormState {
  task: string;
  status: RoadmapStatus;
  priority: RoadmapPriority;
  milestone: string;
  target_date: string;
  deliverables: string[];
  progress: number;
  order_index: number;
}
const EMPTY_FORM: FormState = { task: '', status: 'planned', priority: 'medium', milestone: '', target_date: '', deliverables: [], progress: 0, order_index: 0 };

export default function RoadmapManager({ initial }: { initial: RoadmapItem[] }) {
  const [items, setItems] = useState<RoadmapItem[]>(initial);
  const { toast } = useToast();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<RoadmapItem | null>(null);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<RoadmapStatus | 'all'>('all');

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));
  const resetForm = () => { setForm(EMPTY_FORM); setEditingId(null); setError(''); setShowForm(false); };
  const startCreate = () => { setForm({ ...EMPTY_FORM, order_index: items.length }); setEditingId(null); setError(''); setShowForm(true); };
  const startEdit = (r: RoadmapItem) => {
    setForm({
      task: r.task, status: r.status, priority: r.priority, milestone: r.milestone,
      target_date: r.target_date, deliverables: r.deliverables ?? [], progress: r.progress, order_index: r.order_index,
    });
    setEditingId(r.id); setError(''); setShowForm(true);
  };

  const filtered = useMemo(() => {
    return items
      .filter((r) => statusFilter === 'all' || r.status === statusFilter)
      .filter((r) => {
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        return r.task.toLowerCase().includes(q) || r.milestone.toLowerCase().includes(q);
      });
  }, [items, query, statusFilter]);

  const grouped = useMemo(() => {
    const map = new Map<string, RoadmapItem[]>();
    for (const item of filtered) {
      const key = item.milestone.trim() || 'Unassigned';
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(item);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true); setError('');
    const url = editingId ? `/api/roadmap/${editingId}` : '/api/roadmap';
    try {
      const res = await adminFetch(url, {
        method: editingId ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          task: form.task.trim(), status: form.status, priority: form.priority,
          milestone: form.milestone.trim(), target_date: form.target_date.trim(),
          deliverables: form.deliverables, progress: form.progress, order_index: form.order_index,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) { setError(data.error ?? 'Save failed'); setSaving(false); return; }
      const saved = data.data as RoadmapItem;
      setItems((prev) => {
        const next = editingId ? prev.map((x) => (x.id === saved.id ? saved : x)) : [...prev, saved];
        return [...next].sort((a, b) => a.order_index - b.order_index);
      });
      resetForm();
      toast({ variant: 'success', title: editingId ? 'Item updated' : 'Item created' });
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setError('Save failed.');
      toast({ variant: 'error', title: 'Save failed' });
    } finally { setSaving(false); }
  };

  const confirmDelete = async () => {
    const r = deleteTarget;
    if (!r) return;
    const prev = items;
    setItems((list) => list.filter((x) => x.id !== r.id));
    try {
      const res = await adminFetch(`/api/roadmap/${r.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      if (editingId === r.id) resetForm();
      toast({ variant: 'success', title: 'Item deleted' });
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setItems(prev);
      setError('Delete failed.');
      toast({ variant: 'error', title: 'Delete failed' });
    }
  };

  const handleMove = async (r: RoadmapItem, dir: -1 | 1) => {
    const ordered = sortedByOrder(items);
    const idx = ordered.findIndex((x) => x.id === r.id);
    if (idx < 0) return;
    try {
      const next = await moveItemUpDown(ordered, idx, dir, '/api/roadmap');
      if (!next) return;
      const byId = new Map(next.map((x) => [x.id, x.order_index]));
      setItems((prev) => prev.map((x) => (byId.has(x.id) ? { ...x, order_index: byId.get(x.id)! } : x)));
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setError('Could not reorder roadmap.');
    }
  };

  return (
    <CrudPage>
      <CrudHeader
        title="Roadmap"
        description={`${items.length} ${items.length === 1 ? 'item' : 'items'}`}
        actions={
          <Button variant={showForm ? 'secondary' : 'primary'} icon={<Plus size={16} />} onClick={showForm ? resetForm : startCreate}>
            {showForm ? 'Close' : 'New Item'}
          </Button>
        }
      />

      {error && <Alert variant="error" className="mb-6">{error}</Alert>}

      <AnimatePresence>
        {showForm && (
          <motion.form
            initial="hidden" animate="show" exit="exit" variants={fadeIn}
            onSubmit={handleSubmit}
            className="mb-8 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] p-6 space-y-4"
          >
            <h2 className="text-[var(--color-ink)] font-semibold">{editingId ? 'Edit item' : 'New item'}</h2>
            <Input label="Task" required value={form.task} onChange={(e) => set('task', e.target.value)} placeholder="Migrate to React 19" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select label="Status" value={form.status} onChange={(e) => set('status', e.target.value as RoadmapStatus)} options={STATUSES.map((s) => ({ value: s, label: s }))} />
              <Input label="Milestone" value={form.milestone} onChange={(e) => set('milestone', e.target.value)} placeholder="Phase 7" hint="Optional group heading" />
            </div>

            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={saving}>{editingId ? 'Save changes' : 'Create'}</Button>
              <Button type="button" variant="secondary" onClick={resetForm}>Cancel</Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <CrudToolbar
        search={<CrudSearch value={query} onChange={(e) => setQuery(e.target.value)} onClear={() => setQuery('')} placeholder="Search roadmap…" />}
        filters={
          <CrudFilters>
            {(['all', ...STATUSES] as const).map((s) => (
              <FilterChip key={s} active={statusFilter === s} onClick={() => setStatusFilter(s)}>
                {s === 'all' ? 'All' : s}
              </FilterChip>
            ))}
          </CrudFilters>
        }
      />

      {filtered.length === 0 ? (
        <CrudEmptyState icon={<ListTodo />} title="No roadmap items" description={query || statusFilter !== 'all' ? 'No items match your filters.' : 'Add your first roadmap item.'} action={!showForm ? <Button size="sm" icon={<Plus size={14} />} onClick={startCreate}>New Item</Button> : undefined} />
      ) : (
        <div className="flex flex-col gap-6">
          {grouped.map(([milestone, rItems]) => (
            <div key={milestone}>
              <h2 className="text-sm font-semibold text-[var(--color-muted)] mb-3 flex items-center gap-2">
                {milestone}
                <span className="text-xs text-[var(--color-faint)] font-normal">
                  {rItems.filter((i) => i.status === 'done').length}/{rItems.length} done
                </span>
              </h2>
              <motion.ul variants={staggerContainer} initial="hidden" animate="show" className="flex flex-col gap-3">
                {rItems.map((r) => (
                  <CrudListItem key={r.id} layoutId={r.id} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] p-4 hover:border-[var(--color-border-hover)] transition-colors">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap mb-1.5">
                          <Badge tone={STATUS_TONE[r.status]} size="sm" icon={r.status === 'done' ? <CheckCircle2 /> : undefined}>{r.status}</Badge>
                        </div>
                        <p className="text-[var(--color-ink)] font-medium">{r.task}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <IconButton label="Move up" icon={<ChevronUp size={15} />} variant="ghost" onClick={() => handleMove(r, -1)} />
                        <IconButton label="Move down" icon={<ChevronDown size={15} />} variant="ghost" onClick={() => handleMove(r, 1)} />
                        <IconButton label="Edit" icon={<Pencil size={15} />} variant="ghost" onClick={() => startEdit(r)} />
                        <IconButton label="Delete" icon={<Trash2 size={15} />} variant="danger" onClick={() => setDeleteTarget(r)} />
                      </div>
                    </div>
                  </CrudListItem>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>
      )}
      <DeleteDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        itemName={deleteTarget?.task ?? ''}
        itemType="roadmap item"
      />
    </CrudPage>
  );
}
