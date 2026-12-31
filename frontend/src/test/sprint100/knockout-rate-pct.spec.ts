import { describe, expect, it } from 'vitest';
import { auditKnockoutRatePctBatch } from '../../services/sprint100/knockout-rate-pct';

describe('auditKnockoutRatePctBatch', () => {
  it('computes mean batch value and verifies [0, 85] target', () => {
    expect(auditKnockoutRatePctBatch([42.5, 42.5]).withinTarget).toBe(true);
    expect(auditKnockoutRatePctBatch([111.5, 111.5]).withinTarget).toBe(false);
  });
});
