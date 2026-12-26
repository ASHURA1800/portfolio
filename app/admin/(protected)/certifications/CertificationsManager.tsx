'use client';

import { useState, useMemo } from 'react';
import { Plus, X } from 'lucide-react';
import type { Certification } from '@/types';
import {
  CertificationForm, EMPTY_CERT_FORM, toForm, type CertFormState,
} from '@/components/admin/certifications/CertificationForm';
import { CertificationGrid } from '@/components/admin/certifications/CertificationGrid';
import { CertificationPreview } from '@/components/admin/certifications/CertificationPreview';
import { CertificationToolbar, type FilterOption } from '@/components/admin/certifications/CertificationToolbar';
import { DeleteDialog } from '@/components/admin/ui/ConfirmDialog';
import { adminFetch, SessionExpiredError } from '@/lib/admin/admin-fetch';
import { moveItemUpDown, sortedByOrder } from '@/lib/admin/reorder';

function toPayload(f: CertFormState) {
  return {
    title: f.title.trim(),
    issuer: f.issuer.trim(),
    description: f.description.trim() || undefined,
    image: f.image.trim(),
    icon: f.icon.trim() || '🏆',
    issued_date: f.issued_date || undefined,
    expiry_date: f.expiry_date || undefined,
    credential_url: f.credential_url.trim(),
    skills: f.skills,
    is_featured: f.is_featured,
    order_index: Number(f.order_index) || 0,
  };
}

export default function CertificationsManager({ initial }: { initial: Certification[] }) {
  const [items, setItems] = useState<Certification[]>(initial);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CertFormState>(EMPTY_CERT_FORM);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [preview, setPreview] = useState<Certification | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Certification | null>(null);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterOption>('all');

  const set = <K extends keyof CertFormState>(k: K, v: CertFormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const resetForm = () => { setForm(EMPTY_CERT_FORM); setEditingId(null); setError(''); setShowForm(false); };
  const startCreate = () => { setForm(EMPTY_CERT_FORM); setEditingId(null); setError(''); setShowForm(true); };
  const startEdit = (c: Certification) => { setForm(toForm(c)); setEditingId(c.id); setError(''); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true); setError('');
    const url = editingId ? `/api/certifications/${editingId}` : '/api/certifications';
    try {
      const res = await adminFetch(url, {
        method: editingId ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toPayload(form)),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) { setError(data.error ?? 'Save failed'); setSaving(false); return; }
      const saved = data.data as Certification;
      setItems((prev) => editingId ? prev.map((c) => c.id === saved.id ? saved : c) : [...prev, saved]);
      resetForm();
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setError('Save failed. Check your connection and try again.');
    } finally { setSaving(false); }
  };

  const toggleFeatured = async (c: Certification) => {
    const next = !c.is_featured;
    setItems((prev) => prev.map((x) => x.id === c.id ? { ...x, is_featured: next } : x));
    try {
      const res = await adminFetch(`/api/certifications/${c.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_featured: next }),
      });
      if (!res.ok) throw new Error();
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setItems((prev) => prev.map((x) => x.id === c.id ? { ...x, is_featured: c.is_featured } : x));
      setError('Could not update featured state.');
    }
  };

  const confirmDelete = async () => {
    const c = deleteTarget;
    if (!c) return;
    const prev = items;
    setItems((list) => list.filter((x) => x.id !== c.id));
    try {
      const res = await adminFetch(`/api/certifications/${c.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      if (editingId === c.id) resetForm();
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setItems(prev);
      setError('Delete failed.');
    }
  };

  const handleMove = async (c: Certification, dir: -1 | 1) => {
    const ordered = sortedByOrder(items);
    const idx = ordered.findIndex((x) => x.id === c.id);
    if (idx < 0) return;
    try {
      const next = await moveItemUpDown(ordered, idx, dir, '/api/certifications');
      if (!next) return;
      const byId = new Map(next.map((x) => [x.id, x.order_index]));
      setItems((prev) => prev.map((x) => (byId.has(x.id) ? { ...x, order_index: byId.get(x.id)! } : x)));
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setError('Could not reorder certifications.');
    }
  };

  const visible = useMemo(() => {
    let list = [...items];

    if (filter === 'featured') list = list.filter((c) => c.is_featured);

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((c) =>
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.skills?.some((s) => s.toLowerCase().includes(q))
      );
    }

    return list.sort((a, b) => a.order_index - b.order_index);
  }, [items, filter, search]);

  return (
    <div>
      <div className="pkmn-section-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="pkmn-pokeball-icon" />
          <h1 className="pkmn-section-title">Certifications</h1>
          <span className="pkmn-section-badge">{items.length}</span>
        </div>
        <button
          onClick={showForm ? resetForm : startCreate}
          className="pkmn-btn pkmn-btn--primary"
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? 'Close' : 'New Certification'}
        </button>
      </div>

      <CertificationForm
        open={showForm} editing={!!editingId} form={form}
        saving={saving} error={error}
        onChange={set}
        onSubmit={handleSubmit} onCancel={resetForm}
      />

      <CertificationToolbar
        search={search} onSearch={setSearch}
        filter={filter} onFilter={setFilter}
        total={items.length} visible={visible.length}
      />

      <CertificationGrid
        certs={visible}
        onEdit={startEdit}
        onDelete={setDeleteTarget}
        onToggleFeatured={toggleFeatured}
        onPreview={setPreview}
        onMove={handleMove}
      />

      <CertificationPreview cert={preview} onClose={() => setPreview(null)} />

      <DeleteDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        itemName={deleteTarget?.title ?? ''}
        itemType="certification"
      />
    </div>
  );
}
