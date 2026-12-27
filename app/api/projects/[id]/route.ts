import { NextRequest } from 'next/server';
import { eq } from 'drizzle-orm';
import { db, projects } from '@/lib/db';
import { projectSchema, isUUID } from '@/lib/validation/schemas';
import { parsePartial } from '@/lib/validation/partial';
import { ok, err, validationError } from '@/lib/services/response';
import { requireAdmin, isAuthError } from '@/lib/auth/session';
import { uniqueProjectSlug } from '@/lib/projects/slug-db';
import { revalidateProjectPages } from '@/lib/services/revalidate';

type Params = { params: Promise<{ id: string }> };

// ── GET /api/projects/:id ─────────────────────────────────────────────────────
export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params;
  if (!isUUID(id)) return err('Project not found', 404);

  try {
    const [data] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
    if (!data) return err('Project not found', 404);
    return ok(data);
  } catch {
    return err('Failed to fetch project', 500);
  }
}

// ── PATCH /api/projects/:id ───────────────────────────────────────────────────
export async function PATCH(req: NextRequest, { params }: Params) {
  const auth = await requireAdmin();
  if (isAuthError(auth)) return auth;

  const { id } = await params;
  if (!isUUID(id)) return err('Project not found', 404);

  let body: unknown;
  try { body = await req.json(); } catch { return err('Invalid JSON'); }

  const parsed = parsePartial(projectSchema, body);
  if (!parsed.success) return validationError(parsed.error);

  try {
    const [existing] = await db
      .select({ id: projects.id, slug: projects.slug, title: projects.title })
      .from(projects)
      .where(eq(projects.id, id))
      .limit(1);
    if (!existing) return err('Project not found', 404);

    const update = { ...parsed.data, updated_at: new Date() };
    if (!parsed.data.slug) {
      // Keep an existing slug; create one from the title only when it is missing.
      update.slug = existing.slug || (await uniqueProjectSlug(parsed.data.title ?? existing.title, id));
    }

    const [data] = await db
      .update(projects)
      .set(update)
      .where(eq(projects.id, id))
      .returning();

    revalidateProjectPages(existing.slug, data.slug);
    return ok(data, 'Project updated');
  } catch (e) {
    console.error('[Projects] Update failed:', e);
    return err('Update failed', 500);
  }
}

// ── DELETE /api/projects/:id ──────────────────────────────────────────────────
export async function DELETE(_req: NextRequest, { params }: Params) {
  const auth = await requireAdmin();
  if (isAuthError(auth)) return auth;

  const { id } = await params;
  if (!isUUID(id)) return err('Project not found', 404);

  try {
    const [deleted] = await db
      .delete(projects)
      .where(eq(projects.id, id))
      .returning({ id: projects.id, slug: projects.slug });

    if (!deleted) return err('Project not found', 404);
    revalidateProjectPages(deleted.slug);
    return ok(null, 'Project deleted');
  } catch (e) {
    console.error('[Projects] Delete failed:', e);
    return err('Delete failed', 500);
  }
}
