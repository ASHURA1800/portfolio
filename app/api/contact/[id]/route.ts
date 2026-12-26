import { NextRequest } from 'next/server';
import { eq } from 'drizzle-orm';
import { db, contacts } from '@/lib/db';
import { isUUID } from '@/lib/validation/schemas';
import { ok, err } from '@/lib/services/response';
import { requireAdmin, isAuthError } from '@/lib/auth/session';

type Params = { params: Promise<{ id: string }> };

// ── DELETE /api/contact/:id ───────────────────────────────────────────────────
export async function DELETE(_req: NextRequest, { params }: Params) {
  const auth = await requireAdmin();
  if (isAuthError(auth)) return auth;

  const { id } = await params;
  if (!isUUID(id)) return err('Message not found', 404);

  try {
    const [deleted] = await db
      .delete(contacts)
      .where(eq(contacts.id, id))
      .returning({ id: contacts.id });

    if (!deleted) return err('Message not found', 404);
    return ok(null, 'Message deleted');
  } catch (e) {
    console.error('[Contacts] Delete failed:', e);
    return err('Delete failed', 500);
  }
}
