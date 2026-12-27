import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePartial } from '../lib/validation/partial';
import { blogSchema } from '../lib/validation/schemas';

test('parsePartial keeps only the fields in the request (no Zod defaults)', () => {
  const parsed = parsePartial(blogSchema, { published: false });
  assert.equal(parsed.success, true);
  if (!parsed.success) return;
  // Zod 4 .partial() would also fill tags: [] and gradient here.
  assert.deepEqual(parsed.data, { published: false });
  assert.equal('tags' in parsed.data, false);
  assert.equal('gradient' in parsed.data, false);
});

test('parsePartial keeps sent fields and strips unknown ones', () => {
  const parsed = parsePartial(blogSchema, {
    title: '  New title  ',
    tags: ['Alpha', 'Beta'],
    gradient: 'from-red-500 to-blue-500',
    notAField: true,
  });
  assert.equal(parsed.success, true);
  if (!parsed.success) return;
  assert.deepEqual(parsed.data, {
    title: 'New title',
    tags: ['Alpha', 'Beta'],
    gradient: 'from-red-500 to-blue-500',
  });
});

test('parsePartial accepts an empty object', () => {
  const parsed = parsePartial(blogSchema, {});
  assert.equal(parsed.success, true);
  if (!parsed.success) return;
  assert.deepEqual(parsed.data, {});
});

test('parsePartial rejects invalid values and non-object bodies', () => {
  assert.equal(parsePartial(blogSchema, { published: 'yes' }).success, false);
  assert.equal(parsePartial(blogSchema, []).success, false);
  assert.equal(parsePartial(blogSchema, null).success, false);
  assert.equal(parsePartial(blogSchema, 'text').success, false);
});
