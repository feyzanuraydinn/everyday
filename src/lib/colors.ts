export function getColorWithOpacity(hex: string, opacity: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

export function getPartialColor(hex: string): string {
  return getColorWithOpacity(hex, 0.5);
}

/**
 * Returns the background color for a completion cell based on its value vs target.
 */
export function getCompletionCellColor(
  value: number,
  target: number,
  color: string,
  emptyColor: string,
  opacity: number = 1,
  partialRatio: number = 0.5,
): string {
  if (value >= target) return getColorWithOpacity(color, opacity);
  if (value > 0) return getColorWithOpacity(color, opacity * partialRatio);
  return emptyColor;
}

export function isLightColor(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5;
}
