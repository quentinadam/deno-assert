export function isPlainPrototype(prototype: unknown): boolean {
  return prototype === null || prototype === Object.prototype;
}
