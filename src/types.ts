export interface AiLogRow {
  tag: string;
  student_code: string;
  engine: string;
  prompt: string;
  description: string;
  file: string;
  timestamp: string;
  commit_hash: string;
  notes: string;
  /** Columns a student added by hand. Kept as they are whenever the log is rewritten. */
  extra?: Record<string, string>;
}

export interface TagFormResult {
  studentCode: string;
  engine: string;
  prompt: string;
  description: string;
  notes: string;
  commitHash: string;
}

export type CommentStyle =
  | { kind: 'line'; prefix: string }
  | { kind: 'block'; start: string; end: string };

export const AI_LOG_COLUMNS: (keyof AiLogRow)[] = [
  'tag',
  'student_code',
  'engine',
  'prompt',
  'description',
  'file',
  'timestamp',
  'commit_hash',
  'notes',
];

export const EXPLANATION_ONLY = 'explanation only';

export function isExplanationOnly(row: AiLogRow): boolean {
  return row.description.trim().toLowerCase().startsWith(EXPLANATION_ONLY);
}
