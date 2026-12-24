/** Format a number as Indian rupees without decimals, e.g. ₹1,20,000. */
export function formatINR(value: number): string {
  return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value)}`;
}

/** Join class names, dropping empty values. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** Make a safe, short label from a category label for ids and anchors. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const MAX_ARTWORK_FILES = 5;
export const MAX_ARTWORK_MB = 15;
export const ACCEPTED_ARTWORK =
  '.ai,.cdr,.eps,.pdf,.svg,.png,.jpg,.jpeg,.webp,.zip';
