import { assertNotEquals } from './assertNotEquals.ts';
import { expectFailure } from './expectFailure.test.ts';

Deno.test('assertNotEquals', () => {
  assertNotEquals(1, 2);
  assertNotEquals({ a: 1 }, { a: 2 });
  expectFailure(() => assertNotEquals({ a: 1 }, { a: 1 }), 'values are unexpectedly equal\n  actual: { a: 1 }');
});
