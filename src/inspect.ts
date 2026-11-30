import { bytes } from './bytes.ts';
import { isPlainPrototype } from './isPlainPrototype.ts';
import { temporalTag } from './temporalTag.ts';
import { toHex } from './toHex.ts';
import { typeName } from './typeName.ts';

export function inspect(value: unknown, seen: Set<object> = new Set()): string {
  switch (typeof value) {
    case 'string':
      return JSON.stringify(value);
    case 'bigint':
      return `${value}n`;
    case 'number':
      return Object.is(value, -0) ? '-0' : String(value);
    case 'function':
      return `[Function ${value.name || '(anonymous)'}]`;
    case 'boolean':
    case 'symbol':
    case 'undefined':
      return String(value);
  }
  if (value === null) return 'null';
  const object = value as object;
  if (seen.has(object)) return '[Circular]';
  seen.add(object);
  try {
    return inspectObject(object, seen);
  } finally {
    seen.delete(object);
  }
}

function inspectObject(value: object, seen: Set<object>): string {
  const format = (item: unknown) => inspect(item, seen);
  if (value instanceof Date) return `Date(${Number.isNaN(value.getTime()) ? 'Invalid Date' : value.toISOString()})`;
  if (value instanceof RegExp) return String(value);
  if (typeof URL !== 'undefined' && value instanceof URL) return `URL(${value.href})`;
  const tag = temporalTag(value);
  if (tag !== undefined) return `${tag}(${String(value)})`;
  if (value instanceof Error) {
    const cause = value.cause === undefined ? '' : ` { cause: ${format(value.cause)} }`;
    return `${value.name}: ${value.message}${cause}`;
  }
  if (value instanceof Uint8Array) return `${typeName(value)}(${value.length}) ${toHex(value)}`;
  if (value instanceof ArrayBuffer || value instanceof DataView) {
    return `${typeName(value)}(${value.byteLength}) ${toHex(bytes(value))}`;
  }
  if (ArrayBuffer.isView(value)) {
    const array = value as unknown as ArrayLike<unknown>;
    return `${typeName(value)}(${array.length}) [${Array.from(array, format).join(', ')}]`;
  }
  if (Array.isArray(value)) return `[${value.map(format).join(', ')}]`;
  if (value instanceof Map) {
    return `Map(${value.size}) {${[...value].map(([k, v]) => ` ${format(k)} => ${format(v)}`).join(',')} }`;
  }
  if (value instanceof Set) return `Set(${value.size}) {${[...value].map((v) => ` ${format(v)}`).join(',')} }`;
  const prototype = Object.getPrototypeOf(value);
  const prefix = prototype === null
    ? '[Object: null prototype] '
    : isPlainPrototype(prototype)
    ? ''
    : `${typeName(value)} `;
  const entries = Object.entries(value).map(([key, item]) =>
    `${/^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key)}: ${format(item)}`
  );
  return entries.length === 0 ? `${prefix}{}` : `${prefix}{ ${entries.join(', ')} }`;
}
