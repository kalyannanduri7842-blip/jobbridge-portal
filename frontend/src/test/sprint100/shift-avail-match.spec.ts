import { describe, expect, it } from 'vitest';
import { auditShiftAvailMatchBatch } from '../../services/sprint100/shift-avail-match';

describe('auditShiftAvailMatchBatch', () => {
  it('computes mean batch value and verifies [90, 100] target', () => {
    expect(auditShiftAvailMatchBatch([95.0, 95.0]).withinTarget).toBe(true);
    expect(auditShiftAvailMatchBatch([104.0, 104.0]).withinTarget).toBe(false);
  });
});
