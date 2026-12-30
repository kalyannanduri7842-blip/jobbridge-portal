import { describe, expect, it } from 'vitest';
import { isReferralBonusPayable } from '../../services/hiring/referral-retention';

describe('isReferralBonusPayable', () => {
  it('requires 90d tenure for standard hires and 180d for executive roles', () => {
    expect(isReferralBonusPayable(true, 95, 'ENGINEERING')).toBe(true);
    expect(isReferralBonusPayable(true, 120, 'EXECUTIVE')).toBe(false);
  });
});
