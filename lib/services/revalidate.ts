import { revalidatePath } from 'next/cache';

/** Profile data shows on the details page and on the blog pages (intro, author). */
export function revalidateProfilePages() {
  revalidatePath('/details');
  revalidatePath('/blog');
  revalidatePath('/blog/[slug]', 'page');
}

/** Skills, certifications, experience and roadmap items show on /details. */
export function revalidateDetailsPage() {
  revalidatePath('/details');
}

/** Clear the public project pages after a project changes. Pass the affected slugs. */
export function revalidateProjectPages(...slugs: (string | null | undefined)[]) {
  revalidatePath('/details');
  revalidatePath('/projects/[slug]', 'page');
  for (const slug of slugs) {
    if (slug) revalidatePath(`/projects/${slug}`);
  }
}

/** Clear the blog list and post pages after a post changes. Pass the affected slugs. */
export function revalidateBlogPages(...slugs: (string | null | undefined)[]) {
  revalidatePath('/blog');
  revalidatePath('/blog/[slug]', 'page');
  for (const slug of slugs) {
    if (slug) revalidatePath(`/blog/${slug}`);
  }
}
