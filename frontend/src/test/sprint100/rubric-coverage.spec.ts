import { describe, expect, it } from 'vitest';
import { auditRubricCoverageBatch } from '../../services/sprint100/rubric-coverage';

describe('auditRubricCoverageBatch', () => {
  it('computes mean batch value and verifies [95, 100] target', () => {
    expect(auditRubricCoverageBatch([97.5, 97.5]).withinTarget).toBe(true);
    expect(auditRubricCoverageBatch([103.0, 103.0]).withinTarget).toBe(false);
  });
});
