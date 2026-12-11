export function validateProductName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > 60) return null;
  return trimmed;
}

export function validatePrice(value: unknown): number | null {
  if (typeof value !== "number") return null;
  if (!Number.isInteger(value) || value <= 0 || value > 1_000_000_000) {
    return null;
  }
  return value;
}