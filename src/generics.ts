export function pick<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

export function first<T>(items: T[]): T | undefined {
  return items[0];
}