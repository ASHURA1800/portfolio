import { and, eq } from "drizzle-orm";
import { db, blogs } from "@/lib/db";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";
import { getProfile } from "@/lib/content";
import { PokemonThemeToggle } from "@/components/ui/PokemonThemeToggle";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const slugs = await db
      .select({ slug: blogs.slug })
      .from(blogs)
      .where(eq(blogs.published, true));
    return slugs.map((s) => ({ slug: s.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const [data] = await db
      .select({
        title: blogs.title,
        excerpt: blogs.excerpt,
        tags: blogs.tags,
        thumbnail: blogs.thumbnail,
        created_at: blogs.created_at,
      })
      .from(blogs)
      .where(and(eq(blogs.slug, slug), eq(blogs.published, true)))
      .limit(1);

    if (!data) return { title: "Article Not Found" };

    return {
      title: data.title,
      description: data.excerpt ?? "",
      keywords: data.tags,
      openGraph: {
        title: data.title,
        description: data.excerpt ?? "",
        type: "article",
        publishedTime: data.created_at ? new Date(data.created_at).toISOString() : undefined,
        tags: data.tags ?? undefined,
        ...(data.thumbnail ? { images: [{ url: data.thumbnail }] } : {}),
      },
      twitter: {
        card: "summary_large_image",
        title: data.title,
        description: data.excerpt ?? "",
        ...(data.thumbnail ? { images: [data.thumbnail] } : {}),
      },
    };
  } catch {
    return { title: "Article Not Found" };
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [post] = await db
    .select()
    .from(blogs)
    .where(and(eq(blogs.slug, slug), eq(blogs.published, true)))
    .limit(1);

  if (!post) notFound();

  const profile = await getProfile();
  const article = post;
  const dateStr = article.created_at
    ? new Date(article.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";
  const author = profile.name || profile.username;

  return (
    <main id="main-content" className="min-h-screen bg-[#eef6e9] text-[#1a1a2e] dark:bg-[#10151d] dark:text-[#e6ebf5]">
      <div className="mx-auto max-w-3xl px-6 py-20 md:px-8 md:py-24">
        <div className="mb-10 flex items-center justify-between gap-3">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 rounded-xl bg-[#fffef7] px-4 py-2.5 text-sm font-semibold text-[#2b3560] shadow-[0_6px_16px_rgba(31,45,71,0.08)] transition-colors hover:bg-white dark:bg-[#181e2a] dark:text-[#eef1f8] dark:hover:bg-[#1f2737]"
          >
            <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
            All articles
          </Link>
          <PokemonThemeToggle />
        </div>

        <article className="rounded-3xl border-2 border-[#1a1a2e]/10 bg-[#fffef7] p-6 shadow-[0_14px_36px_rgba(31,45,71,0.08)] dark:border-white/10 dark:bg-[#181e2a] md:p-10">
          <header className="mb-8">
            <div className="mb-5 flex flex-wrap items-center gap-2 text-xs">
              {article.tags?.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full border-2 border-[#1a1a2e] bg-[#3d7dca] px-2.5 py-0.5 font-extrabold uppercase tracking-[0.1em] text-white dark:border-[#dfe6f5]/70"
                >
                  <Tag size={10} />
                  {tag}
                </span>
              ))}
              {article.read_time && (
                <span className="flex items-center gap-1 text-[#9aa3b4] dark:text-[#8f9ab0]">
                  <Clock size={11} />
                  {article.read_time}
                </span>
              )}
            </div>

            <h1 className="mb-4 text-4xl font-bold leading-[1.1] tracking-tight text-[#2b3560] dark:text-[#eef1f8] md:text-5xl" style={{ fontFamily: "Poppins, sans-serif" }}>
              {article.title}
            </h1>

            {article.excerpt && (
              <p className="mb-7 text-xl leading-relaxed text-[#58627a] dark:text-[#b5bece]">{article.excerpt}</p>
            )}

            {article.thumbnail && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={article.thumbnail}
                alt={article.title}
                className="mb-8 w-full rounded-2xl border-2 border-[#1a1a2e]/10 object-cover dark:border-white/10"
              />
            )}

            {author && (
              <div className="flex items-center gap-3 border-t-2 border-dashed border-[#1a1a2e]/10 pt-5 dark:border-white/10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#1a1a2e] bg-[#e3350d] text-sm font-bold text-white dark:border-[#dfe6f5]/70">
                  {author.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#2b3560] dark:text-[#eef1f8]">{author}</div>
                  {dateStr && <div className="text-xs text-[#9aa3b4] dark:text-[#8f9ab0]">{dateStr}</div>}
                </div>
              </div>
            )}
          </header>

          {article.content && (
            <div
              className="pdx-prose"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(article.content) }}
            />
          )}
        </article>

        <div className="mt-8">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 rounded-xl bg-[#fffef7] px-4 py-2.5 text-sm font-semibold text-[#2b3560] shadow-[0_6px_16px_rgba(31,45,71,0.08)] transition-colors hover:bg-white dark:bg-[#181e2a] dark:text-[#eef1f8] dark:hover:bg-[#1f2737]"
          >
            <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
            Back to all articles
          </Link>
        </div>
      </div>
    </main>
  );
}
