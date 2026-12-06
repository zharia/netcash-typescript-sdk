import { z } from 'zod';
import { NetcashValidationError } from './errors.js';

/** Discard rejected values and expose only safe field paths. */
export function parseInput<T>(
  schema: z.ZodType<T>,
  input: unknown,
  rootPath: string,
): T {
  const result = schema.safeParse(input);
  if (result.success) return result.data;

  const paths = result.error.issues.map((issue) => {
    const suffix = issue.path.map(String).join('.');
    return suffix.length > 0 ? rootPath + '.' + suffix : rootPath;
  });
  throw new NetcashValidationError([...new Set(paths)]);
}
