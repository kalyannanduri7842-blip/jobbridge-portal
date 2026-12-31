import { describe, expect, it } from 'vitest';
import { auditSourceMixPctBatch } from '../../services/sprint100/source-mix-pct';

describe('auditSourceMixPctBatch', () => {
  it('computes mean batch value and verifies [35, 100] target', () => {
    expect(auditSourceMixPctBatch([67.5, 67.5]).withinTarget).toBe(true);
    expect(auditSourceMixPctBatch([120.5, 120.5]).withinTarget).toBe(false);
  });
});
