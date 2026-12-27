'use client';

import { AnimatePresence, motion } from 'motion/react';
import type { SkillCategory } from '@/types';
import { skillCategories } from '@/lib/content/skills';
import { fadeIn } from '@/components/admin/ui/motion-presets';
import { Input } from '@/components/admin/ui/Input';
import { Select } from '@/components/admin/ui/Select';
import { Button } from '@/components/admin/ui/Button';
import { Alert } from '@/components/admin/ui/Alert';

export interface SkillFormState {
  name: string;
  category: SkillCategory;
  proficiency: number;
  years: string;
  context: string;
  icon: string;
  order_index: number;
}

interface SkillFormProps {
  open: boolean;
  editing: boolean;
  form: SkillFormState;
  saving: boolean;
  error: string;
  onChange: <K extends keyof SkillFormState>(key: K, value: SkillFormState[K]) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

/** Slide-down create/edit form for a single skill entry. */
export function SkillForm({ open, editing, form, saving, error, onChange, onSubmit, onCancel }: SkillFormProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.form
          initial="hidden" animate="show" exit="exit" variants={fadeIn}
          onSubmit={onSubmit}
          className="mb-8 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] p-6 space-y-4"
        >
          <h2 className="text-[var(--color-ink)] font-semibold">{editing ? 'Edit skill' : 'New skill'}</h2>

          {error && <Alert variant="error">{error}</Alert>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Name" required value={form.name} onChange={(e) => onChange('name', e.target.value)} placeholder="TypeScript" />
            <Select
              label="Category"
              value={form.category}
              onChange={(e) => onChange('category', e.target.value as SkillCategory)}
              options={skillCategories.map((c) => ({ value: c, label: c }))}
            />
          </div>

          <Input
            label="Logo"
            value={form.icon}
            onChange={(e) => onChange('icon', e.target.value)}
            placeholder="https://example.com/logo.svg or ⚡"
            hint="Image URL or emoji. Leave empty to use an automatic logo from the skill name."
          />

          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={saving}>{editing ? 'Save changes' : 'Create'}</Button>
            <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
