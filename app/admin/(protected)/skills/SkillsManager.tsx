'use client';

import { useState, useMemo } from 'react';
import { Plus, X, Search } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import type { Skill, SkillCategory } from '@/types';
import { skillCategories } from '@/lib/content/skills';
import { SKILL_CATALOG, type CatalogSkill } from '@/lib/skill-catalog';
import { SkillCard } from '@/components/admin/skills/SkillCard';
import { SkillForm, type SkillFormState } from '@/components/admin/skills/SkillForm';
import { DeleteDialog } from '@/components/admin/ui/ConfirmDialog';
import { adminFetch, SessionExpiredError } from '@/lib/admin/admin-fetch';
import { moveItemUpDown, sortedByOrder } from '@/lib/admin/reorder';

const EMPTY_FORM: SkillFormState = {
  name: '', category: 'Frontend', proficiency: 70,
  years: '', context: '', icon: '', order_index: 0,
};

function toForm(s: Skill): SkillFormState {
  return {
    name: s.name, category: s.category, proficiency: s.proficiency,
    years: s.years, context: s.context, icon: s.icon ?? '', order_index: s.order_index,
  };
}

export default function SkillsManager({ initial }: { initial: Skill[] }) {
  const [items, setItems] = useState<Skill[]>(initial);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SkillFormState>(EMPTY_FORM);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'All'>('All');
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Skill | null>(null);
  const [catalogQuery, setCatalogQuery] = useState('');
  const [addingName, setAddingName] = useState<string | null>(null);
  const [catalogError, setCatalogError] = useState('');

  const set = <K extends keyof SkillFormState>(k: K, v: SkillFormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const resetForm = () => { setForm(EMPTY_FORM); setEditingId(null); setError(''); setShowForm(false); };
  const startCreate = () => { setForm(EMPTY_FORM); setEditingId(null); setError(''); setShowForm(true); };
  const startEdit = (s: Skill) => { setForm(toForm(s)); setEditingId(s.id); setError(''); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true); setError('');
    const url = editingId ? `/api/skills/${editingId}` : '/api/skills';
    try {
      const res = await adminFetch(url, {
        method: editingId ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(), category: form.category,
          proficiency: Number(form.proficiency) || 0, years: form.years.trim(),
          context: form.context.trim(), icon: form.icon.trim() || undefined,
          order_index: Number(form.order_index) || 0,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) { setError(data.error ?? 'Save failed'); setSaving(false); return; }
      const saved = data.data as Skill;
      setItems((prev) => editingId ? prev.map((x) => x.id === saved.id ? saved : x) : [...prev, saved]);
      resetForm();
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setError('Save failed. Check your connection.');
    } finally { setSaving(false); }
  };

  const existingNames = useMemo(
    () => new Set(items.map((s) => s.name.trim().toLowerCase())),
    [items]
  );

  const catalogMatches = useMemo(() => {
    const q = catalogQuery.trim().toLowerCase();
    const list = q
      ? SKILL_CATALOG.filter(
          (s) => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
        )
      : SKILL_CATALOG;
    return list.filter((s) => !existingNames.has(s.name.toLowerCase()));
  }, [catalogQuery, existingNames]);

  const addFromCatalog = async (entry: CatalogSkill) => {
    if (addingName) return;
    setAddingName(entry.name);
    setCatalogError('');
    try {
      const res = await adminFetch('/api/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: entry.name,
          category: entry.category,
          proficiency: 0,
          years: '',
          context: '',
          order_index: items.length,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setCatalogError(data.error ?? `Could not add ${entry.name}.`);
        return;
      }
      const saved = data.data as Skill;
      setItems((prev) => [...prev, saved]);
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setCatalogError('Could not add skill. Check your connection and try again.');
    } finally {
      setAddingName(null);
    }
  };

  const confirmDelete = async () => {
    const s = deleteTarget;
    if (!s) return;
    const prev = items;
    setItems((list) => list.filter((x) => x.id !== s.id));
    try {
      const res = await adminFetch(`/api/skills/${s.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      if (editingId === s.id) resetForm();
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setItems(prev);
      setError('Delete failed.');
    }
  };

  const handleMove = async (s: Skill, dir: -1 | 1) => {
    const ordered = sortedByOrder(items);
    const idx = ordered.findIndex((x) => x.id === s.id);
    if (idx < 0) return;
    try {
      const next = await moveItemUpDown(ordered, idx, dir, '/api/skills');
      if (!next) return;
      const byId = new Map(next.map((x) => [x.id, x.order_index]));
      setItems((prev) => prev.map((x) => (byId.has(x.id) ? { ...x, order_index: byId.get(x.id)! } : x)));
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setError('Could not reorder skills.');
    }
  };

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: items.length };
    for (const c of skillCategories) {
      map[c] = items.filter((s) => s.category === c).length;
    }
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    let list = activeCategory === 'All' ? items : items.filter((s) => s.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((s) =>
        s.name.toLowerCase().includes(q) ||
        s.context?.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    }
    return [...list].sort((a, b) => a.order_index - b.order_index || a.name.localeCompare(b.name));
  }, [items, activeCategory, search]);

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Skills</h1>
          <p className="admin-page-subtitle">
            {items.length} {items.length === 1 ? 'entry' : 'entries'} · drives the public Skills section
          </p>
        </div>
        <button
          onClick={showForm ? resetForm : startCreate}
          className="admin-btn admin-btn-primary"
        >
          {showForm ? <X size={14} /> : <Plus size={14} />}
          {showForm ? 'Close' : 'New Skill'}
        </button>
      </div>

      <SkillForm
        open={showForm} editing={!!editingId} form={form}
        saving={saving} error={error}
        onChange={set} onSubmit={handleSubmit} onCancel={resetForm}
      />

      <div className="admin-card" style={{ marginBottom: '1rem', padding: '1rem' }}>
        <label className="admin-label" htmlFor="skill-catalog-search">Add skill from list</label>
        <div className="admin-search-wrap" style={{ maxWidth: '100%' }}>
          <Search size={13} className="admin-search-icon" />
          <input
            id="skill-catalog-search"
            type="search"
            value={catalogQuery}
            onChange={(e) => setCatalogQuery(e.target.value)}
            placeholder="Search skills to add: React, Docker, Figma…"
            className="admin-input admin-search-input"
          />
        </div>

        {catalogError && (
          <p role="alert" style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--color-error)' }}>
            {catalogError}
          </p>
        )}

        {catalogMatches.length === 0 ? (
          <p style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--admin-muted)' }}>
            {catalogQuery.trim()
              ? `No more skills match "${catalogQuery.trim()}".`
              : 'All listed skills are already added. Use New Skill to add a custom one.'}
          </p>
        ) : (
          <div
            className="admin-scroll-thin"
            style={{
              display: 'flex', flexWrap: 'wrap', gap: '0.5rem',
              marginTop: '0.75rem', maxHeight: '10.5rem', overflowY: 'auto',
            }}
          >
            {catalogMatches.map((entry) => (
              <button
                key={entry.name}
                type="button"
                onClick={() => addFromCatalog(entry)}
                disabled={addingName !== null}
                className="admin-tab"
                title={`Add ${entry.name} (${entry.category})`}
                style={{ opacity: addingName && addingName !== entry.name ? 0.5 : 1 }}
              >
                {addingName === entry.name ? 'Adding…' : entry.name}
                <Plus size={12} />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="admin-toolbar">
        <div className="admin-search-wrap">
          <Search size={13} className="admin-search-icon" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search skills…"
            className="admin-input admin-search-input"
          />
        </div>

        <div className="admin-tab-group">
          {(['All', ...skillCategories] as const).map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`admin-tab ${active ? 'is-active' : ''}`}
              >
                {cat}
                {counts[cat] > 0 && <span className="admin-tab-count">{counts[cat]}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="admin-empty">
          <div className="admin-empty-icon">⚡</div>
          {search ? `No skills match "${search}"` : items.length === 0 ? 'No skills yet. Create one to populate the public section.' : `No skills in ${activeCategory}.`}
        </div>
      ) : (
        <div className="admin-grid-auto">
          <AnimatePresence mode="popLayout">
            {filtered.map((s) => (
              <SkillCard
                key={s.id}
                skill={s}
                onEdit={startEdit}
                onDelete={setDeleteTarget}
                onMoveUp={() => handleMove(s, -1)}
                onMoveDown={() => handleMove(s, 1)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      <DeleteDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        itemName={deleteTarget?.name ?? ''}
        itemType="skill"
      />
    </div>
  );
}
