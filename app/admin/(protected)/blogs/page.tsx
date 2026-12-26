import { desc } from 'drizzle-orm';
import { db, blogs } from '@/lib/db';
import BlogsManager, { type AdminBlog } from './BlogsManager';

export const dynamic = 'force-dynamic';

async function getBlogs(): Promise<AdminBlog[]> {
  try {
    const rows = await db.select().from(blogs).orderBy(desc(blogs.created_at));
    return rows.map((r) => ({
      ...r,
      created_at: String(r.created_at),
      updated_at: String(r.updated_at),
    })) as AdminBlog[];
  } catch (e) {
    console.error('[Admin Blogs] Failed to load:', e);
    return [];
  }
}

export default async function AdminBlogsPage() {
  return <BlogsManager initial={await getBlogs()} />;
}
