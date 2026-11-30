// Temporal objects keep their state in internal slots, so they expose no properties to compare. They are detected by
// their tag rather than with `instanceof`, because the `Temporal` global does not exist in every supported runtime.
export function temporalTag(value: object): string | undefined {
  const tag = (value as { [Symbol.toStringTag]?: unknown })[Symbol.toStringTag];
  return typeof tag === 'string' && tag.startsWith('Temporal.') ? tag : undefined;
}
