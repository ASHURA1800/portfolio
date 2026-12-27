'use client';

import { useCallback, useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { ProjectStatus, ProjectMetric } from '@/types';
import { backdropFade, drawerSlide } from '@/components/admin/ui/motion-presets';
import { useFocusTrap } from '@/components/admin/ui/useFocusTrap';
import { FloatingField } from '@/components/admin/profile/FloatingField';
import { Input } from '@/components/admin/ui/Input';
import { Select } from '@/components/admin/ui/Select';
import { Switch } from '@/components/admin/ui/Switch';
import { Button } from '@/components/admin/ui/Button';
import { ImageUploader } from '@/components/admin/ui/ImageUploader';
import { IconButton } from '@/components/admin/ui/IconButton';
import { Alert } from '@/components/admin/ui/Alert';
import { ProjectTags } from './ProjectTags';

const STATUSES: ProjectStatus[] = ['live', 'in-progress', 'archived', 'concept'];
const STATUS_OPTIONS = STATUSES.map((s) => ({ value: s, label: s }));

// Hidden case-study fields stay in the form state so existing rows keep their data.
export interface FormState {
  title: string; slug: string; description: string; problem: string; solution: string;
  long_description: string; stack_reasoning: string; image: string; tech_stack: string[];
  screenshots: string[]; learnings: string[]; challenges: string[]; metrics: ProjectMetric[];
  github_url: string; live_url: string; category: string; status: ProjectStatus; year: string;
  featured: boolean; case_study: boolean; order_index: number;
}

export interface ProjectFormProps {
  open: boolean;
  editingId: string | null;
  form: FormState;
  set: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
  error: string;
  saving: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

/** Simple slide-over panel for a project: title, description, stack, links, cover. */
export function ProjectForm({
  open,
  editingId,
  form,
  set,
  error,
  saving,
  onSubmit,
  onClose,
}: ProjectFormProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const titleId = useId();
  const handleClose = useCallback(() => onClose(), [onClose]);
  const containerRef = useFocusTrap<HTMLDivElement>(open, handleClose);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100]">
          <motion.div
            variants={backdropFade}
            initial="hidden"
            animate="show"
            exit="exit"
            className="absolute inset-0 bg-black/60"
            onClick={handleClose}
          />
          <motion.div
            ref={containerRef}
            variants={drawerSlide}
            initial="hidden"
            animate="show"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="absolute right-0 top-0 h-full w-full max-w-2xl bg-[var(--color-bg)] border-l border-[var(--color-border)] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)] shrink-0">
              <h2 id={titleId} className="text-[var(--color-ink)] font-semibold">
                {editingId ? 'Edit project' : 'New project'}
              </h2>
              <IconButton label="Close" icon={<X size={16} />} variant="ghost" onClick={handleClose} />
            </div>

            <form onSubmit={onSubmit} className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6">
              <AnimatePresence mode="wait">
                {error && (
                  <Alert variant="error" key="project-form-error">
                    {error}
                  </Alert>
                )}
              </AnimatePresence>

              <Switch label="Featured" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} />

              <FloatingField label="Title" required value={form.title} onChange={(e) => set('title', e.target.value)} />

              <FloatingField
                label="Short description"
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
                maxLength={160}
                showCount
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <Input label="Category" size="lg" value={form.category} onChange={(e) => set('category', e.target.value)} placeholder="FinTech" />
                <Select
                  label="Status"
                  size="lg"
                  value={form.status}
                  onChange={(e) => set('status', e.target.value as ProjectStatus)}
                  options={STATUS_OPTIONS}
                />
                <Input label="Year" size="lg" value={form.year} onChange={(e) => set('year', e.target.value)} placeholder="2025" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FloatingField label="GitHub URL" type="url" value={form.github_url} onChange={(e) => set('github_url', e.target.value)} />
                <FloatingField label="Live URL" type="url" value={form.live_url} onChange={(e) => set('live_url', e.target.value)} />
              </div>

              <ProjectTags label="Tech stack" tags={form.tech_stack} onChange={(t) => set('tech_stack', t)} placeholder="Add a technology" />

              <ImageUploader
                label="Cover image"
                value={form.image}
                onChange={(v) => set('image', v)}
                hint="PNG, JPG, WebP or GIF. Shown at the top of the project card."
              />

              <div className="flex gap-3 pt-2 pb-2">
                <Button type="submit" variant="primary" loading={saving}>
                  {saving ? 'Saving…' : editingId ? 'Save changes' : 'Create'}
                </Button>
                <Button type="button" variant="secondary" onClick={handleClose}>
                  Cancel
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
