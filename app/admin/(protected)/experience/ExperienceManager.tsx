'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Experience, EmploymentType } from '@/types';
import { TagInput } from '@/components/admin/shared/TagInput';
import { DeleteDialog } from '@/components/admin/ui/ConfirmDialog';
import { adminFetch, SessionExpiredError } from '@/lib/admin/admin-fetch';
import { moveItemUpDown, sortedByOrder } from '@/lib/admin/reorder';
import { ChevronDown, ChevronUp } from 'lucide-react';

const TYPES: EmploymentType[] = ['full-time', 'part-time', 'contract', 'internship', 'freelance'];

interface FormState {
  company: string; role: string; start_date: string; end_date: string;
  location: string; type: EmploymentType; description: string;
  tech_stack: string[]; impact: string[]; achievements: string[];
  current: boolean; order_index: number;
}

const EMPTY_FORM: FormState = {
  company: '', role: '', start_date: '', end_date: '', location: '',
  type: 'full-time', description: '', tech_stack: [], impact: [],
  achievements: [], current: false, order_index: 0,
};

function toForm(x: Experience): FormState {
  return {
    company: x.company, role: x.role, start_date: x.start_date, end_date: x.end_date,
    location: x.location, type: x.type, description: x.description,
    tech_stack: x.tech_stack, impact: x.impact, achievements: x.achievements,
    current: x.current, order_index: x.order_index,
  };
}

export default function ExperienceManager({ initial }: { initial: Experience[] }) {
  const [items, setItems] = useState<Experience[]>(initial);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Experience | null>(null);
  const reduce = useReducedMotion();

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));
  const resetForm = () => { setForm(EMPTY_FORM); setEditingId(null); setError(''); setShowForm(false); };
  const startCreate = () => { setForm(EMPTY_FORM); setEditingId(null); setError(''); setShowForm(true); };
  const startEdit = (x: Experience) => { setForm(toForm(x)); setEditingId(x.id); setError(''); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true); setError('');
    const url = editingId ? `/api/experience/${editingId}` : '/api/experience';
    try {
      const res = await adminFetch(url, {
        method: editingId ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company: form.company.trim(), role: form.role.trim(),
          start_date: form.start_date.trim(), end_date: form.end_date.trim(),
          location: form.location.trim(), type: form.type,
          description: form.description.trim(), tech_stack: form.tech_stack,
          impact: form.impact, achievements: form.achievements,
          current: form.current, order_index: Number(form.order_index) || 0,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) { setError(data.error ?? 'Save failed'); setSaving(false); return; }
      const saved = data.data as Experience;
      setItems((prev) => editingId ? prev.map((x) => x.id === saved.id ? saved : x) : [...prev, saved]);
      resetForm();
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setError('Save failed. Check your connection.');
    }
    finally { setSaving(false); }
  };

  const confirmDelete = async () => {
    const x = deleteTarget;
    if (!x) return;
    const prev = items;
    setItems((list) => list.filter((i) => i.id !== x.id));
    try {
      const res = await adminFetch(`/api/experience/${x.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      if (editingId === x.id) resetForm();
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setItems(prev); setError('Delete failed.');
    }
  };

  const handleMove = async (x: Experience, dir: -1 | 1) => {
    const ordered = sortedByOrder(items);
    const idx = ordered.findIndex((i) => i.id === x.id);
    if (idx < 0) return;
    try {
      const next = await moveItemUpDown(ordered, idx, dir, '/api/experience');
      if (!next) return;
      const byId = new Map(next.map((i) => [i.id, i.order_index]));
      setItems((prev) => prev.map((i) => (byId.has(i.id) ? { ...i, order_index: byId.get(i.id)! } : i)));
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setError('Could not reorder experience.');
    }
  };

  const sorted = sortedByOrder(items);

  return (
    <div>
      {/* ── Header (Pokemon styled) ──────────────────── */}
      <div className="pkmn-section-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="pkmn-pokeball-icon" />
          <h1 className="pkmn-section-title">Experience</h1>
          <span className="pkmn-section-badge">{items.length}</span>
        </div>
        <button
          onClick={showForm ? resetForm : startCreate}
          className="pkmn-btn pkmn-btn--primary"
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? 'Close' : 'New Role'}
        </button>
      </div>

      {/* ── Slide-down form ──────────────────────────────── */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden', marginBottom: '1.5rem' }}
          >
            <form onSubmit={handleSubmit} className="pkmn-form">
              <h2 className="pkmn-form-title">
                <span className="pkmn-pokeball-icon" style={{ width: 18, height: 18 }} />
                {editingId ? 'Edit Role' : 'New Role'}
              </h2>

              {error && (
                <div role="alert" style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '0.5rem',
                  background: 'rgba(240, 128, 48, 0.1)',
                  border: '2px solid var(--pkmn-fire)',
                  color: 'var(--pkmn-fire)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  marginBottom: '1rem'
                }}>
                  {error}
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label htmlFor="exp-company" className="pkmn-label">Company *</label>
                  <input id="exp-company" required className="pkmn-input" value={form.company} onChange={(e) => set('company', e.target.value)} placeholder="Acme Corp" />
                </div>
                <div>
                  <label htmlFor="exp-role" className="pkmn-label">Role *</label>
                  <input id="exp-role" required className="pkmn-input" value={form.role} onChange={(e) => set('role', e.target.value)} placeholder="Senior Engineer" />
                </div>
                <div>
                  <label htmlFor="exp-start" className="pkmn-label">Start *</label>
                  <input id="exp-start" required className="pkmn-input" value={form.start_date} onChange={(e) => set('start_date', e.target.value)} placeholder="Jan 2022" />
                </div>
                <div>
                  <label htmlFor="exp-end" className="pkmn-label">End</label>
                  <input id="exp-end" className="pkmn-input" value={form.end_date} onChange={(e) => set('end_date', e.target.value)} placeholder="(blank if current)" />
                </div>
                <div>
                  <label htmlFor="exp-type" className="pkmn-label">Type</label>
                  <select id="exp-type" className="pkmn-input" value={form.type} onChange={(e) => set('type', e.target.value as EmploymentType)}>
                    {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="exp-order" className="pkmn-label">Order</label>
                  <input id="exp-order" type="number" className="pkmn-input" value={form.order_index} onChange={(e) => set('order_index', Number(e.target.value))} />
                </div>
              </div>

              <div style={{ marginTop: '1rem' }}>
                <label htmlFor="exp-location" className="pkmn-label">Location</label>
                <input id="exp-location" className="pkmn-input" value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="Reykjavík, IS" />
              </div>

              <div style={{ marginTop: '1rem' }}>
                <label htmlFor="exp-desc" className="pkmn-label">Description</label>
                <textarea id="exp-desc" rows={2} className="pkmn-input" value={form.description} onChange={(e) => set('description', e.target.value)} style={{ resize: 'vertical' }} />
              </div>

              <div style={{ marginTop: '1rem' }}>
                <TagInput label="Tech stack" tags={form.tech_stack} onChange={(t) => set('tech_stack', t)} placeholder="Add a technology" variant="cyan" />
              </div>
              <div style={{ marginTop: '1rem' }}>
                <TagInput label="Impact (rendered as bullets)" tags={form.impact} onChange={(t) => set('impact', t)} placeholder="Lead with the outcome" />
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--pkmn-border)', marginTop: '1rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.current} onChange={(e) => set('current', e.target.checked)} style={{ accentColor: 'var(--pkmn-red)', width: '1rem', height: '1rem' }} />
                Current role
              </label>

              <div style={{ display: 'flex', gap: '0.625rem', marginTop: '1rem' }}>
                <button type="submit" disabled={saving} className="pkmn-btn pkmn-btn--primary">
                  {saving ? 'Saving…' : editingId ? 'Save changes' : 'Create role'}
                </button>
                <button type="button" onClick={resetForm} className="pkmn-btn pkmn-btn--ghost">Cancel</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Timeline list (Pokemon trainer journey) ──────────────────── */}
      {sorted.length === 0 ? (
        <div className="pkmn-empty">
          <div className="pkmn-empty-icon">💼</div>
          <div className="pkmn-empty-title">No experience yet</div>
          <div className="pkmn-empty-desc">Create one to populate your trainer journey.</div>
        </div>
      ) : (
        <div className="pkmn-timeline">
          {sorted.map((x, i) => {
            const markerClass = x.current ? 'pkmn-timeline-marker--current' : 'pkmn-timeline-marker--past';
            return (
              <div key={x.id} className="pkmn-timeline-item">
                <div className={`pkmn-timeline-marker ${markerClass}`}>
                  {x.current ? '⚡' : i + 1}
                </div>
                <div className="pkmn-card" style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem' }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.75rem', color: 'rgba(26, 26, 46, 0.5)' }}>
                          {x.start_date} — {x.current ? 'Present' : x.end_date || '—'}
                        </span>
                        {x.current && <span className="pkmn-type pkmn-type--grass">Current</span>}
                        <span className="pkmn-type pkmn-type--normal">{x.type}</span>
                      </div>
                      <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1rem', fontWeight: 600, color: 'var(--pkmn-border)', margin: '0.25rem 0 0' }}>{x.role}</h3>
                      <p style={{ fontSize: '0.875rem', color: 'rgba(26, 26, 46, 0.6)', margin: 0 }}>
                        {x.company}{x.location ? ` · ${x.location}` : ''}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.25rem', flexShrink: 0 }}>
                      <button onClick={() => handleMove(x, -1)} className="pkmn-btn pkmn-btn--icon pkmn-btn--ghost" aria-label="Move up" title="Move up">
                        <ChevronUp size={14} />
                      </button>
                      <button onClick={() => handleMove(x, 1)} className="pkmn-btn pkmn-btn--icon pkmn-btn--ghost" aria-label="Move down" title="Move down">
                        <ChevronDown size={14} />
                      </button>
                      <button onClick={() => startEdit(x)} className="pkmn-btn pkmn-btn--icon pkmn-btn--ghost" aria-label="Edit">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                        </svg>
                      </button>
                      <button onClick={() => setDeleteTarget(x)} className="pkmn-btn pkmn-btn--icon pkmn-btn--ghost" aria-label="Delete" style={{ color: 'var(--pkmn-fire)' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                      </button>
                    </div>
                  </div>

                  {x.description && <p style={{ fontSize: '0.875rem', color: 'rgba(26, 26, 46, 0.7)', marginTop: '0.75rem', lineHeight: 1.5 }}>{x.description}</p>}

                  {x.impact?.length > 0 && (
                    <ul style={{ marginTop: '0.75rem', paddingLeft: '1rem', listStyle: 'none' }}>
                      {x.impact.map((line, i) => (
                        <li key={i} style={{ fontSize: '0.75rem', color: 'rgba(26, 26, 46, 0.6)', display: 'flex', alignItems: 'flex-start', gap: '0.375rem', marginBottom: '0.25rem' }}>
                          <span style={{ color: 'var(--pkmn-red)', flexShrink: 0 }}>▶</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {x.tech_stack?.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px dashed rgba(26, 26, 46, 0.1)' }}>
                      {x.tech_stack.map((t) => <span key={t} className="pkmn-chip">{t}</span>)}
                    </div>
                  )}

                </div>
              </div>
            );
          })}
        </div>
      )}
      <DeleteDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        itemName={deleteTarget ? `${deleteTarget.role} @ ${deleteTarget.company}` : ''}
        itemType="role"
      />
    </div>
  );
}
