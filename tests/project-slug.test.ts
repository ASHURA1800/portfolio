import test from 'node:test';
import assert from 'node:assert/strict';
import { pickProjectSlug } from '../lib/projects/slug';

test('pickProjectSlug builds a slug from the title', async () => {
  assert.equal(await pickProjectSlug('  Hello, World!  ', async () => false), 'hello-world');
});

test('pickProjectSlug falls back to "project" when the title has no letters or numbers', async () => {
  assert.equal(await pickProjectSlug('!!!', async () => false), 'project');
});

test('pickProjectSlug adds -2, -3 when slugs are taken', async () => {
  const taken = new Set(['my-app', 'my-app-2']);
  const seen: string[] = [];
  const slug = await pickProjectSlug('My App', async (candidate) => {
    seen.push(candidate);
    return taken.has(candidate);
  });
  assert.equal(slug, 'my-app-3');
  assert.deepEqual(seen, ['my-app', 'my-app-2', 'my-app-3']);
});

test('pickProjectSlug falls back to a timestamp suffix after 99 clashes', async () => {
  let calls = 0;
  const slug = await pickProjectSlug('My App', async () => {
    calls += 1;
    return true;
  });
  assert.equal(calls, 99);
  assert.match(slug, /^my-app-\d{10,}$/);
});
