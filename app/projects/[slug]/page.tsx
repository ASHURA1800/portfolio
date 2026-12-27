import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code } from 'lucide-react';
import { getProjectBySlug, getCaseStudySlugs, getProjects } from '@/lib/content';
import type { ProjectStatus } from '@/types';
import { CountUp } from '@/components/ui/CountUp';
import { PokemonThemeToggle } from '@/components/ui/PokemonThemeToggle';

const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: 'Live',
  'in-progress': 'In progress',
  archived: 'Archived',
  concept: 'Concept',
};

// DB-driven, so allow slugs that didn't exist at build time; ISR keeps it fast.
export const dynamicParams = true;
export const revalidate = 60;

export async function generateStaticParams() {
  return (await getCaseStudySlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: 'Project not found' };

  const description = project.description || project.solution || undefined;
  const canonical = `/projects/${slug}`;
  const rawCover = project.image || project.screenshots[0];
  // Uploaded images are stored inline as data URLs — not usable as a social image link.
  const cover = rawCover && !rawCover.startsWith('data:') ? rawCover : undefined;

  return {
    title: project.title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      url: canonical,
      title: project.title,
      description,
      ...(cover ? { images: [{ url: cover }] } : {}),
    },
  };
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#e3350d]">
        {label}
      </h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it, i) => (
        <li key={i} className="flex max-w-[70ch] gap-3 leading-relaxed text-[#58627a] dark:text-[#b5bece]">
          <span className="mt-2.5 h-1 w-1 flex-none rounded-full bg-accent-400" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const images = project.screenshots;
  const overview = project.long_description || project.description;

  // prev/next within the case-study set only (the only pages that exist)
  const all = await getProjects();
  const caseStudies = all.filter((p) => p.slug);
  const idx = caseStudies.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? caseStudies[idx - 1] : null;
  const next = idx >= 0 && idx < caseStudies.length - 1 ? caseStudies[idx + 1] : null;

  return (
        <main id="main-content" className="min-h-screen bg-[#eef6e9] px-[var(--space-gutter)] py-20 text-[#1a1a2e] dark:bg-[#10151d] dark:text-[#e6ebf5] md:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-[#fffef7] px-4 py-2.5 text-sm font-semibold text-[#2b3560] shadow-[0_6px_16px_rgba(31,45,71,0.08)] transition-colors hover:bg-white dark:bg-[#181e2a] dark:text-[#eef1f8] dark:hover:bg-[#1f2737]"
          >
            <ArrowLeft size={15} />
            Back to projects
          </Link>
          <PokemonThemeToggle />
        </div>

        <header className="mt-8 rounded-3xl border-2 border-[#1a1a2e]/10 bg-[#fffef7] p-6 shadow-[0_14px_36px_rgba(31,45,71,0.08)] dark:border-white/10 dark:bg-[#181e2a] md:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9aa3b4] dark:text-[#8f9ab0]">
            <span>{project.year}</span>
            <span className="text-[#cbd2dc] dark:text-[#8b96ac]">·</span>
            <span>{STATUS_LABEL[project.status]}</span>
            {project.category && (
              <>
                <span className="text-[#cbd2dc] dark:text-[#8b96ac]">·</span>
                <span>{project.category}</span>
              </>
            )}
          </div>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-[#2b3560] dark:text-[#eef1f8] md:text-5xl">
            {project.title}
          </h1>
          {overview && (
            <p className="mt-5 max-w-[70ch] text-xl leading-relaxed text-[#58627a] dark:text-[#b5bece]">{overview}</p>
          )}
        </header>

        {project.image && (
          <div className="mt-6 overflow-hidden rounded-3xl border-2 border-[#1a1a2e]/10 bg-[#fffef7] shadow-[0_14px_36px_rgba(31,45,71,0.08)] dark:border-white/10 dark:bg-[#181e2a]">
            {/* Uploaded covers are inline data URLs, which next/image cannot optimize. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={`${project.title} cover`}
              className="block max-h-[440px] w-full object-cover"
            />
          </div>
        )}

        <div className="mt-6 space-y-7 rounded-3xl border-2 border-[#1a1a2e]/10 bg-[#fffef7] p-6 shadow-[0_14px_36px_rgba(31,45,71,0.08)] dark:border-white/10 dark:bg-[#181e2a] md:p-8">
          {project.problem && (
            <Section label="Problem">
              <p className="max-w-[70ch] leading-relaxed text-[#58627a] dark:text-[#b5bece]">{project.problem}</p>
            </Section>
          )}
          {(project.solution || project.description) && (
            <Section label="Solution">
              <p className="max-w-[70ch] leading-relaxed text-[#58627a] dark:text-[#b5bece]">{project.solution || project.description}</p>
            </Section>
          )}

          {project.tech_stack.length > 0 && (
            <Section label="Tech stack">
              <div className="flex flex-wrap gap-2">
                {project.tech_stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border-2 border-[#1a1a2e] bg-[#eef2f6] px-2.5 py-1 text-xs font-semibold text-[#2b3560] dark:border-[#dfe6f5]/60 dark:bg-[#242c3c] dark:text-[#dfe6f5]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {project.stack_reasoning && (
                <p className="mt-4 max-w-[70ch] leading-relaxed text-[#58627a] dark:text-[#b5bece]">
                  {project.stack_reasoning}
                </p>
              )}
            </Section>
          )}

          {project.challenges.length > 0 && (
            <Section label="Challenges">
              <BulletList items={project.challenges} />
            </Section>
          )}
          {project.learnings.length > 0 && (
            <Section label="Learnings">
              <BulletList items={project.learnings} />
            </Section>
          )}
          {project.metrics.length > 0 && (
            <Section label="Results">
              <dl className="flex flex-wrap gap-x-12 gap-y-4">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#9aa3b4] dark:text-[#8f9ab0]">{m.label}</dt>
                    <dd className="mt-1 text-2xl text-[#2b3560] dark:text-[#eef1f8]">
                      <CountUp value={m.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>
          )}
        </div>
      </div>

      {/* Screenshots — break out wider than the 70ch text column. Click to open
          full-size in a new tab (no modal, no lightbox JS). */}
      {images.length > 0 && (
        <div className="mx-auto mt-8 max-w-5xl">
          <div className="space-y-5">
            {images.map((src) => (
              <a
                key={src}
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-xl border border-[#1a1a2e]/10 bg-[#fffef7] dark:border-white/10 dark:bg-[#181e2a]"
              >
                <Image
                  src={src}
                  alt={`${project.title} screenshot`}
                  width={1280}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="h-auto w-full"
                />
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="mx-auto mt-8 max-w-3xl">
        {(project.live_url || project.github_url) && (
          <div className="flex flex-wrap items-center gap-3">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1a1a2e] bg-[#e3350d] px-4 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#1a1a2e] transition-transform hover:-translate-y-0.5"
              >
                Live demo <ArrowUpRight size={15} />
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1a1a2e] bg-[#fffef7] px-4 py-2.5 text-sm font-bold text-[#2b3560] shadow-[3px_3px_0_#1a1a2e] transition-transform hover:-translate-y-0.5 dark:border-[#dfe6f5]/60 dark:bg-[#1f2634] dark:text-[#eef1f8] dark:shadow-[3px_3px_0_#0b0f16]"
              >
                <Code size={15} /> View code
              </a>
            )}
          </div>
        )}

        {(prev || next) && (
          <nav className="mt-10 flex items-center justify-between gap-4 border-t-2 border-dashed border-[#1a1a2e]/10 pt-6 text-sm dark:border-white/10">
            {prev ? (
              <Link
                href={`/projects/${prev.slug}`}
                className="inline-flex items-center gap-2 text-[#58627a] transition-colors hover:text-[#2b3560] dark:text-[#b5bece] dark:hover:text-[#eef1f8]"
              >
                <ArrowLeft size={15} />
                {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                className="inline-flex items-center gap-2 text-[#58627a] transition-colors hover:text-[#2b3560] dark:text-[#b5bece] dark:hover:text-[#eef1f8]"
              >
                {next.title}
                <ArrowRight size={15} />
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
      </div>
    </main>
  );
}
