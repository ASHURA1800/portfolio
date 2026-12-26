'use client';

import { useMemo, useState } from 'react';
import DOMPurify from 'isomorphic-dompurify';
import { Eye, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { Input } from '@/components/admin/ui/Input';
import { Textarea } from '@/components/admin/ui/Textarea';
import { Button } from '@/components/admin/ui/Button';
import { Switch } from '@/components/admin/ui/Switch';
import { Alert } from '@/components/admin/ui/Alert';
import { Modal } from '@/components/admin/ui/Modal';
import { TagInput } from '@/components/admin/ui/TagInput';
import { Badge } from '@/components/admin/ui/Badge';
import { DeleteDialog } from '@/components/admin/ui/ConfirmDialog';
import { adminFetch, SessionExpiredError } from '@/lib/admin/admin-fetch';
import { slugify } from '@/lib/admin/slug';

export interface AdminBlog {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  thumbnail: string | null;
  gradient: string;
  tags: string[];
  read_time: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
}

interface FormState {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail: string;
  gradient: string;
  tags: string[];
  read_time: string;
  published: boolean;
}

const EMPTY_FORM: FormState = {
  title: '', slug: '', excerpt: '', content: '', thumbnail: '',
  gradient: 'from-violet-600 to-blue-600', tags: [], read_time: '', published: false,
};

function toForm(b: AdminBlog): FormState {
  return {
    title: b.title, slug: b.slug, excerpt: b.excerpt ?? '', content: b.content ?? '',
    thumbnail: b.thumbnail ?? '', gradient: b.gradient, tags: b.tags ?? [],
    read_time: b.read_time ?? '', published: b.published,
  };
}

function toPayload(f: FormState) {
  return {
    title: f.title.trim(),
    slug: f.slug.trim(),
    excerpt: f.excerpt.trim() || undefined,
    content: f.content,
    thumbnail: f.thumbnail.trim() || undefined,
    gradient: f.gradient,
    tags: f.tags,
    read_time: f.read_time.trim() || undefined,
    published: f.published,
  };
}

export default function BlogsManager({ initial }: { initial: AdminBlog[] }) {
  const [items, setItems] = useState<AdminBlog[]>(initial);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [preview, setPreview] = useState<FormState | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminBlog | null>(null);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const resetForm = () => { setForm(EMPTY_FORM); setEditingId(null); setError(''); setShowForm(false); };
  const startCreate = () => { setForm(EMPTY_FORM); setEditingId(null); setError(''); setShowForm(true); };
  const startEdit = (b: AdminBlog) => {
    setForm(toForm(b)); setEditingId(b.id); setError(''); setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTitleChange = (value: string) => {
    setForm((f) => ({
      ...f,
      title: value,
      slug: editingId || f.slug ? f.slug : slugify(value),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true); setError('');
    const url = editingId ? `/api/blogs/${editingId}` : '/api/blogs';
    try {
      const res = await adminFetch(url, {
        method: editingId ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toPayload(form)),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) { setError(data.error ?? 'Save failed'); setSaving(false); return; }
      const saved = data.data as AdminBlog;
      setItems((prev) => editingId
        ? prev.map((b) => (b.id === saved.id ? saved : b))
        : [saved, ...prev]);
      resetForm();
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setError('Save failed. Check your connection and try again.');
    } finally { setSaving(false); }
  };

  const togglePublished = async (b: AdminBlog) => {
    const next = !b.published;
    setItems((prev) => prev.map((x) => (x.id === b.id ? { ...x, published: next } : x)));
    try {
      const res = await adminFetch(`/api/blogs/${b.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: next }),
      });
      if (!res.ok) throw new Error();
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setItems((prev) => prev.map((x) => (x.id === b.id ? { ...x, published: b.published } : x)));
      setError('Could not update publish state.');
    }
  };

  const confirmDelete = async () => {
    const b = deleteTarget;
    if (!b) return;
    const prev = items;
    setItems((list) => list.filter((x) => x.id !== b.id));
    try {
      const res = await adminFetch(`/api/blogs/${b.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      if (editingId === b.id) resetForm();
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setItems(prev);
      setError('Delete failed.');
    }
  };

  const visible = useMemo(() => {
    let list = items;
    if (filter === 'published') list = list.filter((b) => b.published);
    if (filter === 'draft') list = list.filter((b) => !b.published);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((b) =>
        b.title.toLowerCase().includes(q) ||
        b.slug.toLowerCase().includes(q) ||
        (b.tags ?? []).some((t) => t.toLowerCase().includes(q))
      );
    }
    return list;
  }, [items, search, filter]);

  return (
    <div>
      <div className="pkmn-section-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="pkmn-pokeball-icon" />
          <h1 className="pkmn-section-title">Blog</h1>
          <span className="pkmn-section-badge">{items.length}</span>
        </div>
        <button onClick={showForm ? resetForm : startCreate} className="pkmn-btn pkmn-btn--primary">
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? 'Close' : 'New Post'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 space-y-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
        >
          <h2 className="font-semibold text-[var(--color-ink)]">
            {editingId ? 'Edit post' : 'New post'}
          </h2>
          {error && <Alert variant="error">{error}</Alert>}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Input
              label="Title"
              required
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="How I built this portfolio"
            />
            <Input
              label="Slug"
              required
              value={form.slug}
              onChange={(e) => set('slug', e.target.value)}
              placeholder="how-i-built-this-portfolio"
              hint="Used for /blog/<slug>"
            />
          </div>

          <Textarea
            label="Excerpt"
            rows={2}
            value={form.excerpt}
            onChange={(e) => set('excerpt', e.target.value)}
            placeholder="Short summary shown on the blog list."
          />

          <Textarea
            label="Content (HTML)"
            rows={10}
            value={form.content}
            onChange={(e) => set('content', e.target.value)}
            placeholder="<p>Write your post here…</p>"
            hint="HTML is sanitized before it is shown on the site."
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Input
              label="Thumbnail URL"
              type="url"
              value={form.thumbnail}
              onChange={(e) => set('thumbnail', e.target.value)}
              placeholder="https://example.com/cover.png"
            />
            <Input
              label="Read time"
              value={form.read_time}
              onChange={(e) => set('read_time', e.target.value)}
              placeholder="5 min read"
            />
          </div>

          <TagInput
            label="Tags"
            values={form.tags}
            onChange={(v) => set('tags', v)}
            placeholder="Add a tag and press Enter"
          />

          <div className="flex flex-wrap items-center gap-6">
            <Switch
              label="Published"
              description="Visible on the public blog"
              checked={form.published}
              onChange={(e) => set('published', e.target.checked)}
            />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button type="submit" loading={saving}>{editingId ? 'Save changes' : 'Create'}</Button>
            <Button type="button" variant="secondary" onClick={() => setPreview(form)}>
              <Eye size={14} /> Preview
            </Button>
            <Button type="button" variant="secondary" onClick={resetForm}>Cancel</Button>
          </div>
        </form>
      )}

      {!showForm && error && <Alert variant="error" className="mb-4">{error}</Alert>}

      <div className="admin-toolbar">
        <div className="admin-search-wrap">
          <Search size={13} className="admin-search-icon" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts…"
            className="admin-input admin-search-input"
          />
        </div>
        <div className="admin-tab-group">
          {(['all', 'published', 'draft'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`admin-tab ${filter === f ? 'is-active' : ''}`}
            >
              {f === 'all' ? 'All' : f === 'published' ? 'Published' : 'Drafts'}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="pkmn-empty">
          <div className="pkmn-empty-icon">📝</div>
          <div className="pkmn-empty-title">{items.length === 0 ? 'No posts yet' : 'No matches'}</div>
          <div className="pkmn-empty-desc">
            {items.length === 0 ? 'Create your first blog post.' : 'Try a different search or filter.'}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visible.map((b) => (
            <div
              key={b.id}
              className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
            >
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <Badge tone={b.published ? 'success' : 'neutral'} size="sm">
                  {b.published ? 'published' : 'draft'}
                </Badge>
                {b.read_time && <span className="text-xs text-[var(--color-faint)]">{b.read_time}</span>}
              </div>
              <h3 className="font-semibold text-[var(--color-ink)]">{b.title}</h3>
              <p className="mt-1 truncate text-xs text-[var(--color-faint)]">/blog/{b.slug}</p>
              {b.excerpt && (
                <p className="mt-2 line-clamp-2 text-sm text-[var(--color-muted)]">{b.excerpt}</p>
              )}
              {(b.tags ?? []).length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {b.tags.map((t) => (
                    <span key={t} className="rounded-full bg-[var(--color-bg)] px-2 py-0.5 text-xs text-[var(--color-muted)]">
                      {t}
                    </span>
                  ))}
                </div>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[var(--color-border)] pt-3">
                <Button size="sm" variant="ghost" onClick={() => startEdit(b)}>
                  <Pencil size={13} /> Edit
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setPreview(toForm(b))}>
                  <Eye size={13} /> Preview
                </Button>
                <Button size="sm" variant="ghost" onClick={() => togglePublished(b)}>
                  {b.published ? 'Unpublish' : 'Publish'}
                </Button>
                <Button size="sm" variant="ghost" className="text-[var(--color-error)]" onClick={() => setDeleteTarget(b)}>
                  <Trash2 size={13} /> Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={!!preview}
        onClose={() => setPreview(null)}
        title={preview?.title || 'Preview'}
        description={preview?.slug ? `/blog/${preview.slug} · ${preview?.published ? 'published' : 'draft'}` : undefined}
        size="lg"
      >
        {preview && (
          <article className="flex flex-col gap-4">
            {preview.excerpt && (
              <p className="text-lg text-[var(--color-muted)]">{preview.excerpt}</p>
            )}
            {preview.thumbnail && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview.thumbnail}
                alt={preview.title}
                className="max-h-64 w-full rounded-lg border border-[var(--color-border)] object-cover"
              />
            )}
            {(preview.tags ?? []).length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {preview.tags.map((t) => (
                  <span key={t} className="rounded-full bg-[var(--color-bg)] px-2 py-0.5 text-xs text-[var(--color-muted)]">
                    {t}
                  </span>
                ))}
              </div>
            )}
            <div
              className="prose-light text-sm text-[var(--color-ink)]"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(preview.content || '<p><em>No content yet.</em></p>') }}
            />
          </article>
        )}
      </Modal>

      <DeleteDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        itemName={deleteTarget?.title ?? ''}
        itemType="blog post"
      />
    </div>
  );
}
