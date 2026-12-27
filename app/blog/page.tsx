import { eq, desc } from 'drizzle-orm';
import { db, blogs } from '@/lib/db';
import { Metadata } from 'next';
import { Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { getProfile } from '@/lib/content';
import { PokemonThemeToggle } from '@/components/ui/PokemonThemeToggle';

async function getBlogIntro() {
  const profile = await getProfile();
  return profile.blogIntro;
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: 'Writing', description: (await getBlogIntro()) ?? undefined };
}

export const revalidate = 60;

async function getPublishedPosts() {
  try {
    return await db
      .select({
        id: blogs.id,
        title: blogs.title,
        slug: blogs.slug,
        excerpt: blogs.excerpt,
        tags: blogs.tags,
        read_time: blogs.read_time,
        created_at: blogs.created_at,
      })
      .from(blogs)
      .where(eq(blogs.published, true))
      .orderBy(desc(blogs.created_at));
  } catch (e) {
    console.error('[Blog List] Failed to load posts:', e);
    return [];
  }
}

export default async function BlogListPage() {
  const [posts, blogIntro] = await Promise.all([getPublishedPosts(), getBlogIntro()]);

  return (
    <main id="main-content" className="min-h-screen bg-[#eef6e9] text-[#1a1a2e] dark:bg-[#10151d] dark:text-[#e6ebf5]">
      <div className="mx-auto max-w-4xl px-6 py-20 md:px-8 md:py-24">
        <div className="mb-10 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-xl bg-[#fffef7] px-4 py-2.5 text-sm font-semibold text-[#2b3560] shadow-[0_6px_16px_rgba(31,45,71,0.08)] transition-colors hover:bg-white dark:bg-[#181e2a] dark:text-[#eef1f8] dark:hover:bg-[#1f2737]"
          >
            <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
            Back to portfolio
          </Link>
          <PokemonThemeToggle />
        </div>

        <div className="mb-12 rounded-3xl border-2 border-[#1a1a2e]/10 bg-[#fffef7] p-6 shadow-[0_14px_36px_rgba(31,45,71,0.08)] dark:border-white/10 dark:bg-[#181e2a] md:p-8">
          <div className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#9aa3b4] dark:text-[#8f9ab0]">
            <span className="inline-block h-4 w-4 rounded-full border-2 border-[#22252b] bg-[linear-gradient(180deg,#e3350d_0_42%,#22252b_42%_58%,#fff_58%_100%)]" />
            Writing
          </div>
          <h1 className="mb-4 text-4xl font-bold leading-[1.05] tracking-tight text-[#2b3560] dark:text-[#eef1f8] md:text-6xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
            All <span className="text-[#e3350d]">articles</span>
          </h1>
          {blogIntro && (
            <p className="max-w-xl text-lg leading-relaxed text-[#58627a] dark:text-[#b5bece]">{blogIntro}</p>
          )}
        </div>

        {posts.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-[#1a1a2e]/15 bg-[#fffef7]/60 p-10 text-center text-[#6c7791] dark:border-white/15 dark:bg-[#181e2a]/70 dark:text-[#aab3c7]">
            No articles published yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {posts.map((post) => {
              const tag = post.tags?.[0] ?? 'Article';
              const dateStr = post.created_at
                ? new Date(post.created_at).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })
                : '';

              return (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
                  <article className="rounded-2xl border-2 border-[#1a1a2e]/10 bg-[#fffef7] p-5 shadow-[4px_4px_0_rgba(26,26,46,0.12)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[6px_6px_0_rgba(26,26,46,0.18)] dark:border-white/10 dark:bg-[#181e2a] dark:shadow-[4px_4px_0_rgba(0,0,0,0.35)] dark:group-hover:shadow-[6px_6px_0_rgba(0,0,0,0.45)] md:p-6">
                    <div className="mb-2 flex items-center gap-3 text-xs">
                      <span className="rounded-full border-2 border-[#1a1a2e] bg-[#e3350d] px-2.5 py-0.5 font-extrabold uppercase tracking-[0.1em] text-white dark:border-[#dfe6f5]/70">
                        {tag}
                      </span>
                      {post.read_time && (
                        <span className="flex items-center gap-1 text-[#9aa3b4] dark:text-[#8f9ab0]">
                          <Clock size={11} />
                          {post.read_time}
                        </span>
                      )}
                    </div>
                    <h2 className="mb-2 text-2xl font-bold leading-snug text-[#2b3560] transition-colors duration-200 group-hover:text-[#e3350d] dark:text-[#eef1f8] md:text-3xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="mb-3 max-w-2xl leading-relaxed text-[#58627a] dark:text-[#b5bece]">{post.excerpt}</p>
                    )}
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-[#9aa3b4] dark:text-[#8f9ab0]">{dateStr}</span>
                      <span className="font-semibold text-[#2fa36b]">Read more →</span>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
