'use client';

import { useEffect, useMemo, useState } from 'react';
import { Check, Mail, MailOpen, Reply, Search, Trash2 } from 'lucide-react';
import { Button } from '@/components/admin/ui/Button';
import { Badge } from '@/components/admin/ui/Badge';
import { Alert } from '@/components/admin/ui/Alert';
import { DeleteDialog } from '@/components/admin/ui/ConfirmDialog';
import { adminFetch, SessionExpiredError } from '@/lib/admin/admin-fetch';

export interface AdminMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

const READ_KEY = 'admin-read-messages';

function loadRead(): Set<string> {
  try {
    const raw = localStorage.getItem(READ_KEY);
    return new Set<string>(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set<string>();
  }
}

function saveRead(ids: Set<string>) {
  try {
    localStorage.setItem(READ_KEY, JSON.stringify([...ids]));
  } catch {
    // ignore storage failures
  }
}

function formatDate(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit',
  });
}

export default function MessagesManager({ initial }: { initial: AdminMessage[] }) {
  const [items, setItems] = useState<AdminMessage[]>(initial);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<AdminMessage | null>(null);

  useEffect(() => {
    setReadIds(loadRead());
  }, []);

  const toggleRead = (id: string) => {
    setReadIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveRead(next);
      return next;
    });
  };

  const openMessage = (m: AdminMessage) => {
    setOpenId((cur) => (cur === m.id ? null : m.id));
    if (!readIds.has(m.id)) {
      setReadIds((prev) => {
        const next = new Set(prev);
        next.add(m.id);
        saveRead(next);
        return next;
      });
    }
  };

  const confirmDelete = async () => {
    const m = deleteTarget;
    if (!m) return;
    const prev = items;
    setItems((list) => list.filter((x) => x.id !== m.id));
    try {
      const res = await adminFetch(`/api/contact/${m.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      if (openId === m.id) setOpenId(null);
    } catch (e) {
      if (e instanceof SessionExpiredError) return;
      setItems(prev);
      setError('Delete failed.');
    }
  };

  const visible = useMemo(() => {
    let list = items;
    if (filter === 'unread') list = list.filter((m) => !readIds.has(m.id));
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((m) =>
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
      );
    }
    return list;
  }, [items, search, filter, readIds]);

  const unreadCount = items.filter((m) => !readIds.has(m.id)).length;

  return (
    <div>
      <div className="pkmn-section-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="pkmn-pokeball-icon" />
          <h1 className="pkmn-section-title">Messages</h1>
          <span className="pkmn-section-badge">{items.length}</span>
          {unreadCount > 0 && <Badge tone="info" size="sm">{unreadCount} unread</Badge>}
        </div>
      </div>

      {error && <Alert variant="error" className="mb-4">{error}</Alert>}

      <div className="admin-toolbar">
        <div className="admin-search-wrap">
          <Search size={13} className="admin-search-icon" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search messages…"
            className="admin-input admin-search-input"
          />
        </div>
        <div className="admin-tab-group">
          <button onClick={() => setFilter('all')} className={`admin-tab ${filter === 'all' ? 'is-active' : ''}`}>
            All <span className="admin-tab-count">{items.length}</span>
          </button>
          <button onClick={() => setFilter('unread')} className={`admin-tab ${filter === 'unread' ? 'is-active' : ''}`}>
            Unread {unreadCount > 0 && <span className="admin-tab-count">{unreadCount}</span>}
          </button>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="pkmn-empty">
          <div className="pkmn-empty-icon">📬</div>
          <div className="pkmn-empty-title">{items.length === 0 ? 'No messages yet' : 'No matches'}</div>
          <div className="pkmn-empty-desc">
            {items.length === 0 ? 'Messages from the contact form will appear here.' : 'Try a different search or filter.'}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {visible.map((m) => {
            const isRead = readIds.has(m.id);
            const isOpen = openId === m.id;
            return (
              <div
                key={m.id}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openMessage(m)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      {!isRead && <Badge tone="info" size="sm">new</Badge>}
                      <span className="text-xs text-[var(--color-faint)]">{formatDate(m.created_at)}</span>
                    </div>
                    <p className={`truncate text-[var(--color-ink)] ${isRead ? 'font-normal' : 'font-semibold'}`}>
                      {m.subject}
                    </p>
                    <p className="truncate text-sm text-[var(--color-muted)]">
                      {m.name} · {m.email}
                    </p>
                  </button>
                  <div className="flex shrink-0 items-center gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleRead(m.id)}
                      title={isRead ? 'Mark unread' : 'Mark read'}
                    >
                      {isRead ? <Mail size={14} /> : <MailOpen size={14} />}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-[var(--color-error)]"
                      onClick={() => setDeleteTarget(m)}
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>

                {isOpen && (
                  <div className="mt-4 border-t border-[var(--color-border)] pt-4">
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--color-ink)]">
                      {m.message}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}
                        className="pkmn-btn pkmn-btn--sm pkmn-btn--primary"
                        style={{ textDecoration: 'none' }}
                      >
                        <Reply size={13} /> Reply
                      </a>
                      <Button size="sm" variant="secondary" onClick={() => toggleRead(m.id)}>
                        <Check size={13} /> {isRead ? 'Mark unread' : 'Mark read'}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <DeleteDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        itemName={deleteTarget ? `${deleteTarget.subject} from ${deleteTarget.name}` : ''}
        itemType="message"
      />
    </div>
  );
}
