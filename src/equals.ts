import { AssertionError } from './AssertionError.ts';
import { bytes } from './bytes.ts';
import { isPlainPrototype } from './isPlainPrototype.ts';
import { temporalTag } from './temporalTag.ts';
import { typeName } from './typeName.ts';

export function equals(a: unknown, b: unknown, stack: [object, object][] = []): boolean {
  if (a === b) return true;
  if (typeof a === 'number' && typeof b === 'number') return Number.isNaN(a) && Number.isNaN(b);
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  const prototype = Object.getPrototypeOf(a);
  if (prototype !== Object.getPrototypeOf(b)) {
    if (!isPlainPrototype(prototype) || !isPlainPrototype(Object.getPrototypeOf(b))) return false;
  }
  // A pair already being compared higher up the stack is a cycle: assume equal and let the other branches decide.
  if (stack.some(([x, y]) => x === a && y === b)) return true;
  stack.push([a, b]);
  try {
    return equalObjects(a, b, stack);
  } finally {
    stack.pop();
  }
}

// `a` and `b` share a prototype (or are both plain objects), so checking the type of `a` is enough.
function equalObjects(a: object, b: object, stack: [object, object][]): boolean {
  if (a instanceof Date) return Object.is(a.getTime(), (b as Date).getTime());
  if (a instanceof RegExp) return String(a) === String(b);
  if (typeof URL !== 'undefined' && a instanceof URL) return a.href === (b as URL).href;
  if (temporalTag(a) !== undefined) return String(a) === String(b);
  if (a instanceof ArrayBuffer || a instanceof DataView) {
    const bytesA = bytes(a);
    const bytesB = bytes(b as ArrayBuffer | DataView);
    return bytesA.length === bytesB.length && bytesA.every((value, index) => value === bytesB[index]);
  }
  if (ArrayBuffer.isView(a) || Array.isArray(a)) {
    const arrayA = a as ArrayLike<unknown>;
    const arrayB = b as ArrayLike<unknown>;
    if (arrayA.length !== arrayB.length) return false;
    for (let index = 0; index < arrayA.length; index++) {
      if (!equals(arrayA[index], arrayB[index], stack)) return false;
    }
    return true;
  }
  if (a instanceof Map) {
    const mapB = b as Map<unknown, unknown>;
    return a.size === mapB.size &&
      [...a].every(([key, value]) => mapB.has(key) && equals(value, mapB.get(key), stack));
  }
  if (a instanceof Set) {
    const setB = b as Set<unknown>;
    if (a.size !== setB.size) return false;
    // Members present by identity in both sets match trivially; the rest must pair up one to one by deep equality.
    const unmatched = [...setB].filter((value) => !a.has(value));
    for (const value of a) {
      if (setB.has(value)) continue;
      const index = unmatched.findIndex((other) => equals(value, other, stack));
      if (index === -1) return false;
      unmatched.splice(index, 1);
    }
    return true;
  }
  if (a instanceof Error) {
    const errorB = b as Error;
    if (a.name !== errorB.name || a.message !== errorB.message || !equals(a.cause, errorB.cause, stack)) return false;
  }
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (
    keysA.length === 0 && keysB.length === 0 && !isPlainPrototype(Object.getPrototypeOf(a)) && !(a instanceof Error)
  ) {
    throw new AssertionError(
      `cannot compare values of type ${typeName(a)}: they have no enumerable own properties ` +
        '(their state is likely held in #private fields or internal slots)',
    );
  }
  return keysA.length === keysB.length &&
    keysA.every((key) =>
      Object.hasOwn(b, key) &&
      equals((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key], stack)
    );
}
