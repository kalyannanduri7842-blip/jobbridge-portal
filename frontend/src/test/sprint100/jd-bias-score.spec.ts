import { describe, expect, it } from 'vitest';
import { auditJdBiasScoreBatch } from '../../services/sprint100/jd-bias-score';

describe('auditJdBiasScoreBatch', () => {
  it('computes mean batch value and verifies [0, 0] target', () => {
    expect(auditJdBiasScoreBatch([0.0, 0.0]).withinTarget).toBe(true);
    expect(auditJdBiasScoreBatch([3.0, 3.0]).withinTarget).toBe(false);
  });
});
