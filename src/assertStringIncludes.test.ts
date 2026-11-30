import { assertStringIncludes } from './assertStringIncludes.ts';
import { expectFailure } from './expectFailure.test.ts';

Deno.test('assertStringIncludes', () => {
  assertStringIncludes('hello world', 'world');
  expectFailure(() => assertStringIncludes('hello', 'world'), 'expected to include: "world"');
});
