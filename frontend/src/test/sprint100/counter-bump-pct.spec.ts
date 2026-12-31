import { describe, expect, it } from 'vitest';
import { auditCounterBumpPctBatch } from '../../services/sprint100/counter-bump-pct';

describe('auditCounterBumpPctBatch', () => {
  it('computes mean batch value and verifies [0, 15] target', () => {
    expect(auditCounterBumpPctBatch([7.5, 7.5]).withinTarget).toBe(true);
    expect(auditCounterBumpPctBatch([20.5, 20.5]).withinTarget).toBe(false);
  });
});
