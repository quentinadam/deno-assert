import { temporalTag } from './temporalTag.ts';

export function typeName(value: object): string {
  return temporalTag(value) ?? (value as { constructor?: { name?: string } }).constructor?.name ?? 'Object';
}
