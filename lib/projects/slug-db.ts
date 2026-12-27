import { and, eq, ne } from 'drizzle-orm';
import { db, projects } from '@/lib/db';
import { pickProjectSlug } from '@/lib/projects/slug';

/** Build a unique project slug from a title, checking the database for clashes. */
export async function uniqueProjectSlug(title: string, excludeId?: string): Promise<string> {
  return pickProjectSlug(title, async (slug) => {
    const where = excludeId
      ? and(eq(projects.slug, slug), ne(projects.id, excludeId))
      : eq(projects.slug, slug);
    const [row] = await db.select({ id: projects.id }).from(projects).where(where).limit(1);
    return Boolean(row);
  });
}
