import { desc } from 'drizzle-orm';
import { db, contacts } from '@/lib/db';
import MessagesManager, { type AdminMessage } from './MessagesManager';

export const dynamic = 'force-dynamic';

async function getMessages(): Promise<AdminMessage[]> {
  try {
    const rows = await db.select().from(contacts).orderBy(desc(contacts.created_at)).limit(200);
    return rows.map((r) => ({
      ...r,
      created_at: String(r.created_at),
    })) as AdminMessage[];
  } catch (e) {
    console.error('[Admin Messages] Failed to load:', e);
    return [];
  }
}

export default async function AdminMessagesPage() {
  return <MessagesManager initial={await getMessages()} />;
}
