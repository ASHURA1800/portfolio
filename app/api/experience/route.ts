import { NextRequest } from 'next/server';
import { asc } from 'drizzle-orm';
import { db, experience } from '@/lib/db';
import { experienceSchema, paginationSchema } from '@/lib/validation/schemas';
import { ok, err, created, validationError } from '@/lib/services/response';
import { requireAdmin, isAuthError } from '@/lib/auth/session';
import { revalidateDetailsPage } from '@/lib/services/revalidate';

// ── GET /api/experience — public ─────────────────────────────────────────────
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const params = paginationSchema.safeParse(Object.fromEntries(url.searchParams));
  const { page, limit } = params.success ? params.data : { page: 1, limit: 100 };
  const from = (page - 1) * limit;

  try {
    const items = await db
      .select()
      .from(experience)
      .orderBy(asc(experience.order_index))
      .limit(limit)
      .offset(from);
    const total = await db.$count(experience);
    return ok({ items, total, page, limit, totalPages: Math.ceil(total / limit) });
  } catch {
    return err('Failed to fetch experience', 500);
  }
}

// ── POST /api/experience — admin create ──────────────────────────────────────
export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if (isAuthError(auth)) return auth;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err('Invalid JSON');
  }

  const parsed = experienceSchema.safeParse(body);
  if (!parsed.success) return validationError(parsed.error);

  try {
    const [data] = await db.insert(experience).values(parsed.data).returning();
    revalidateDetailsPage();
    return created(data, 'Experience created');
  } catch (e) {
    console.error('[Experience] Create failed:', e);
    return err('Failed to create experience', 500);
  }
}
