import { describe, expect, it } from 'vitest';
import { auditProbationMonthsBatch } from '../../services/sprint100/probation-months';

describe('auditProbationMonthsBatch', () => {
  it('computes mean batch value and verifies [3, 6] target', () => {
    expect(auditProbationMonthsBatch([4.5, 4.5]).withinTarget).toBe(true);
    expect(auditProbationMonthsBatch([9.0, 9.0]).withinTarget).toBe(false);
  });
});
