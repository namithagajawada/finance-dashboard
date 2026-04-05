/**
 * Format a number as Indian Rupees with full comma separation.
 * e.g. 85000 → ₹85,000
 */
export const formatCurrency = (n) =>
  `₹${Math.abs(n).toLocaleString("en-IN")}`;

/**
 * Compact currency — abbreviates large numbers.
 * e.g. 150000 → ₹1.5L, 5000 → ₹5K
 */
export const formatCompact = (n) => {
  const a = Math.abs(n);
  if (a >= 100000) return `₹${(a / 100000).toFixed(1)}L`;
  if (a >= 1000)   return `₹${(a / 1000).toFixed(1)}K`;
  return `₹${a}`;
};

/**
 * Format a YYYY-MM-DD date string to human-readable.
 * e.g. "2025-01-15" → "15 Jan 2025"
 */
export const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day:   "numeric",
    month: "short",
    year:  "numeric",
  });

/**
 * Extract YYYY-MM month key from a date string.
 */
export const toMonthKey = (d) => d.slice(0, 7);

/**
 * Convert YYYY-MM key to short display label.
 * e.g. "2025-01" → "Jan '25"
 */
export const monthLabel = (k) =>
  new Date(k + "-01").toLocaleDateString("en-IN", {
    month: "short",
    year:  "2-digit",
  });

/**
 * Calculate percentage change between two values.
 */
export const pctChange = (current, previous) => {
  if (!previous) return 0;
  return +((current - previous) / previous * 100).toFixed(1);
};
