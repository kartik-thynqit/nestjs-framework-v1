export function toIsoDate(value: Date | string): string {
  return new Date(value).toISOString();
}
