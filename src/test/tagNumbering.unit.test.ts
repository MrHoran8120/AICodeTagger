import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getNextTag } from '../tagNumbering';
import { AiLogRow } from '../types';

function row(tag: string): AiLogRow {
  return {
    tag,
    student_code: '',
    engine: '',
    prompt: '',
    description: '',
    file: '',
    timestamp: '',
    commit_hash: '',
    notes: '',
  };
}

test('starts at 001 when there are no rows', () => {
  assert.equal(getNextTag([], [], 2027), 'AI-2027-001');
});

test('increments from the highest existing ID, in any order, across years', () => {
  assert.equal(getNextTag([row('AI-2027-009'), row('AI-2026-002')], [], 2027), 'AI-2027-010');
});

test('ignores malformed and 1.0.0 tags', () => {
  assert.equal(getNextTag([row('nope'), row('AI-1005')], [], 2027), 'AI-2027-001');
});

test('cross-checks against extra tags found live in code', () => {
  assert.equal(getNextTag([row('AI-2027-001')], ['AI-2027-007'], 2027), 'AI-2027-008');
});
