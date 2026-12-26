import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { computeMovedOrder, sortedByOrder } from '../lib/admin/reorder';
import { slugify } from '../lib/admin/slug';

test('computeMovedOrder swaps adjacent items and reassigns indexes', () => {
  const items = [
    { id: 'a', order_index: 0 },
    { id: 'b', order_index: 1 },
    { id: 'c', order_index: 2 },
  ];
  const moved = computeMovedOrder(items, 1, -1);
  assert.deepEqual(moved?.map((i) => i.id), ['b', 'a', 'c']);
  assert.deepEqual(moved?.map((i) => i.order_index), [0, 1, 2]);
});

test('computeMovedOrder returns null at boundaries', () => {
  const items = [
    { id: 'a', order_index: 0 },
    { id: 'b', order_index: 1 },
  ];
  assert.equal(computeMovedOrder(items, 0, -1), null);
  assert.equal(computeMovedOrder(items, 1, 1), null);
});

test('sortedByOrder does not mutate input', () => {
  const items = [
    { id: 'b', order_index: 2 },
    { id: 'a', order_index: 1 },
  ];
  const sorted = sortedByOrder(items);
  assert.deepEqual(sorted.map((i) => i.id), ['a', 'b']);
  assert.equal(items[0].id, 'b');
});

test('slugify builds URL-safe slugs', () => {
  assert.equal(slugify('Hello, World!'), 'hello-world');
  assert.equal(slugify('  My  _ Post -- 2 '), 'my-post-2');
});

// Smoke checks for admin invariants that are easy to regress.
const managers = [
  'app/admin/(protected)/projects/ProjectsManager.tsx',
  'app/admin/(protected)/skills/SkillsManager.tsx',
  'app/admin/(protected)/experience/ExperienceManager.tsx',
  'app/admin/(protected)/certifications/CertificationsManager.tsx',
  'app/admin/(protected)/roadmap/RoadmapManager.tsx',
  'app/admin/(protected)/profile/ProfileManager.tsx',
  'app/admin/(protected)/blogs/BlogsManager.tsx',
  'app/admin/(protected)/messages/MessagesManager.tsx',
];

test('every admin manager uses adminFetch, not raw fetch', () => {
  for (const file of managers) {
    const src = readFileSync(file, 'utf8');
    assert.match(src, /adminFetch/, `${file} should use adminFetch`);
    assert.doesNotMatch(src, /await fetch\(/, `${file} should not call raw fetch`);
  }
});

test('no window.confirm remains in admin managers', () => {
  for (const file of managers) {
    const src = readFileSync(file, 'utf8');
    assert.doesNotMatch(src, /\bconfirm\(/, `${file} should use DeleteDialog`);
  }
});

test('Vercel Blob storage code is removed', () => {
  const pkg = readFileSync('package.json', 'utf8');
  assert.doesNotMatch(pkg, /@vercel\/blob/);
  for (const file of [
    'lib/storage/upload.ts',
    'app/api/storage/[bucket]/route.ts',
    'app/api/resume/download/route.ts',
  ]) {
    assert.throws(() => readFileSync(file), `${file} should be deleted`);
  }
});
