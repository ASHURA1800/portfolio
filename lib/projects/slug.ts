import { slugify } from '@/lib/admin/slug';

/**
 * Pick a free project slug from a title: base, base-2, base-3…
 * `isTaken` tells whether a candidate slug is already in use.
 */
export async function pickProjectSlug(
  title: string,
  isTaken: (slug: string) => Promise<boolean>
): Promise<string> {
  const base = slugify(title) || 'project';

  for (let n = 1; n < 100; n++) {
    const candidate = n === 1 ? base : `${base}-${n}`;
    if (!(await isTaken(candidate))) return candidate;
  }

  return `${base}-${Date.now()}`;
}
