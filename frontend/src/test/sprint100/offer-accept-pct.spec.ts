import { describe, expect, it } from 'vitest';
import { auditOfferAcceptPctBatch } from '../../services/sprint100/offer-accept-pct';

describe('auditOfferAcceptPctBatch', () => {
  it('computes mean batch value and verifies [75, 100] target', () => {
    expect(auditOfferAcceptPctBatch([87.5, 87.5]).withinTarget).toBe(true);
    expect(auditOfferAcceptPctBatch([108.5, 108.5]).withinTarget).toBe(false);
  });
});
