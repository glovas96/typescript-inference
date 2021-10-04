export type Shape = { kind: 'circle'; r: number } | { kind: 'rect'; w: number; h: number };

export function area(shape: Shape): number {
  if (shape.kind === 'circle') return Math.PI * shape.r ** 2;
  return shape.w * shape.h;
}

export function parseId(raw: string | number): number {
  if (typeof raw === 'string') return Number.parseInt(raw, 10);
  return raw;
}