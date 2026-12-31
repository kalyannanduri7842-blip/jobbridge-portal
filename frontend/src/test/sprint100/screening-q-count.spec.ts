import { describe, expect, it } from 'vitest';
import { auditScreeningQCountBatch } from '../../services/sprint100/screening-q-count';

describe('auditScreeningQCountBatch', () => {
  it('computes mean batch value and verifies [1, 6] target', () => {
    expect(auditScreeningQCountBatch([3.5, 3.5]).withinTarget).toBe(true);
    expect(auditScreeningQCountBatch([9.0, 9.0]).withinTarget).toBe(false);
  });
});
