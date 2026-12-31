import { describe, expect, it } from 'vitest';
import { auditPhishUrlBlockBatch } from '../../services/sprint100/phish-url-block';

describe('auditPhishUrlBlockBatch', () => {
  it('computes mean batch value and verifies [0, 0] target', () => {
    expect(auditPhishUrlBlockBatch([0.0, 0.0]).withinTarget).toBe(true);
    expect(auditPhishUrlBlockBatch([3.0, 3.0]).withinTarget).toBe(false);
  });
});
