/** Simple Icons slugs for common skill names that do not match their logo slug. */
const ALIASES: Record<string, string> = {
  'node.js': 'nodedotjs',
  nodejs: 'nodedotjs',
  node: 'nodedotjs',
  'next.js': 'nextdotjs',
  nextjs: 'nextdotjs',
  'react.js': 'react',
  reactjs: 'react',
  'vue.js': 'vuedotjs',
  vue: 'vuedotjs',
  'tailwind css': 'tailwindcss',
  tailwind: 'tailwindcss',
  'c++': 'cplusplus',
  'c#': 'csharp',
  '.net': 'dotnet',
  'express.js': 'express',
  'amazon web services': 'amazonwebservices',
  aws: 'amazonwebservices',
  gcp: 'googlecloud',
  'google cloud': 'googlecloud',
  html: 'html5',
  css: 'css3',
  postgres: 'postgresql',
  mongo: 'mongodb',
  'github actions': 'githubactions',
  bash: 'gnubash',
  shell: 'gnubash',
};

/**
 * Best-guess logo URL for a skill.
 * Uses the saved icon URL when it is a link. Otherwise guesses a Simple Icons
 * logo from the skill name. Returns null when no usable name is available.
 */
export function skillLogoUrl(icon: string | null | undefined, name: string): string | null {
  const raw = (icon ?? '').trim();
  if (/^(https?:\/\/|\/)/i.test(raw)) return raw;

  const key = name.trim().toLowerCase();
  if (!key) return null;
  if (ALIASES[key]) return `https://cdn.simpleicons.org/${ALIASES[key]}`;

  const slug = key
    .replace(/\.js$/, 'dotjs')
    .replace(/\+/g, 'plus')
    .replace(/#/g, 'sharp')
    .replace(/[^a-z0-9]/g, '');
  return slug ? `https://cdn.simpleicons.org/${slug}` : null;
}
