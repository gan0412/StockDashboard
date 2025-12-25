/**
 * Utility functions for formatting values in the dashboard
 */

/**
 * Format a number as currency (USD)
 *
 * @param value - The number to format
 * @param minimumFractionDigits - Minimum decimal places (default: 2)
 * @returns Formatted currency string
 */
export function formatCurrency(
  value: number,
  minimumFractionDigits = 2
): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Format a number as a percentage
 *
 * @param value - The percentage value (e.g., 2.5 for 2.5%)
 * @param includeSign - Whether to include + sign for positive values
 * @returns Formatted percentage string
 */
export function formatPercent(value: number, includeSign = true): string {
  const sign = includeSign && value > 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

/**
 * Format a price change with sign
 *
 * @param value - The change amount
 * @returns Formatted change string with + or - sign
 */
export function formatChange(value: number): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${formatCurrency(value)}`;
}

/**
 * Format large numbers with abbreviations (K, M, B)
 *
 * @param value - The number to format
 * @returns Abbreviated number string
 */
export function formatLargeNumber(value: number): string {
  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(2)}B`;
  }
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(2)}K`;
  }
  return value.toString();
}

/**
 * Format a date/time for display
 *
 * @param date - Date to format
 * @returns Formatted date/time string
 */
export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
}

/**
 * Get CSS class name based on value (positive, negative, neutral)
 *
 * @param value - The numeric value to evaluate
 * @returns CSS class name string
 */
export function getChangeClass(value: number): string {
  if (value > 0) return 'stock-gain';
  if (value < 0) return 'stock-loss';
  return 'stock-neutral';
}

/**
 * Debounce function to limit how often a function can fire
 *
 * @param fn - Function to debounce
 * @param delay - Delay in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}
