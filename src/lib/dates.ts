/**
 * Post dates are calendar days (YYYY-MM-DD in frontmatter), which JavaScript
 * reads as midnight UTC. Formatting that in a browser west of UTC shows the
 * previous day. Rebuild the value as a local date so the day never shifts
 * with the reader's time zone.
 */
export function postDate(value: string | Date): Date {
  const d = new Date(value);
  return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}
