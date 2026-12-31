import { describe, expect, it } from 'vitest';
import { auditResumeParseMsBatch } from '../../services/sprint100/resume-parse-ms';

describe('auditResumeParseMsBatch', () => {
  it('computes mean batch value and verifies [10, 1200] target', () => {
    expect(auditResumeParseMsBatch([605.0, 605.0]).withinTarget).toBe(true);
    expect(auditResumeParseMsBatch([1558.0, 1558.0]).withinTarget).toBe(false);
  });
});
