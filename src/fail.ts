import { AssertionError } from './AssertionError.ts';

// The first line is the summary, which a custom string error replaces; the remaining lines are details.
export function fail(error: Error | string | undefined, [summary, ...details]: string[]): never {
  if (error instanceof Error) throw error;
  throw new AssertionError([error ?? summary, ...details].join('\n'));
}
