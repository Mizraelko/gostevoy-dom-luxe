export type Nullable<T> = T | null | undefined;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}




