import type { ZodError, ZodObject, ZodRawShape, z } from 'zod';

type PartialResult<T> =
  | { success: true; data: Partial<T> }
  | { success: false; error: ZodError };

/**
 * Parse a partial PATCH body and keep only the fields that were sent.
 *
 * Zod 4 applies `.default()` values to missing keys even after `.partial()`.
 * Without this, a request like `{ published: true }` would also reset columns
 * such as `tags` and `gradient` to their schema defaults.
 */
export function parsePartial<S extends ZodObject<ZodRawShape>>(
  schema: S,
  body: unknown
): PartialResult<z.infer<S>> {
  const parsed = schema.partial().safeParse(body);
  if (!parsed.success) return { success: false, error: parsed.error as ZodError };

  // safeParse above rejects non-objects, so body is a plain object here.
  const sent = body as Record<string, unknown>;
  const values = parsed.data as Record<string, unknown>;
  const data: Record<string, unknown> = {};
  for (const key of Object.keys(values)) {
    if (Object.prototype.hasOwnProperty.call(sent, key)) data[key] = values[key];
  }
  return { success: true, data: data as Partial<z.infer<S>> };
}
