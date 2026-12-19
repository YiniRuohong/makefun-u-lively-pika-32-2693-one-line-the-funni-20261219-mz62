export function label(name: string): string {
  return `[${name}]`;
}

export function chars(count: number): string {
  return `${count} char${count === 1 ? "" : "s"}`;
}

export function limit(count: number, max: number): string {
  return `${chars(count)} of ${max}`;
}
