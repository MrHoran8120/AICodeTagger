import { AiLogRow } from './types';

const TAG_PATTERN = /^AI-\d{4}-(\d+)$/;

/**
 * Next ID in the policy format AI-<year>-NNN. The number runs across the whole
 * project, so it keeps counting up when the year changes. Old 1.0.0 tags
 * (AI-1001) use a different shape, so they can never clash with these.
 */
export function getNextTag(rows: AiLogRow[], extraTags: Iterable<string>, year: number): string {
  let max = 0;
  for (const tag of [...rows.map((r) => r.tag), ...extraTags]) {
    const m = TAG_PATTERN.exec(tag.trim());
    if (m) {
      max = Math.max(max, parseInt(m[1], 10));
    }
  }
  return `AI-${year}-${String(max + 1).padStart(3, '0')}`;
}
