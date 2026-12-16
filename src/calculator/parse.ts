export function parseNumber(raw: string): number {
  const parsed = Number(raw.replace(',', '.').replace(/\s/g, ''));

  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}
