import { describe, expect, it } from 'vitest';
import { classifyOfferApprovalH } from '../../services/sprint100/offer-approval-h';

describe('classifyOfferApprovalH', () => {
  it('flags healthy vs breach states for offer_approval_h', () => {
    expect(classifyOfferApprovalH('rec-1', 18.5).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyOfferApprovalH('rec-2', 47.5).severity).toBe('BREACH');
  });
});
