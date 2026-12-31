import { describe, expect, it } from 'vitest';
import { checkVisaSponsorDaysQuota } from '../../services/sprint100/visa-sponsor-days';

describe('checkVisaSponsorDaysQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for visa_sponsor_days', () => {
    expect(checkVisaSponsorDaysQuota(957.5, 0).permitted).toBe(true);
    expect(checkVisaSponsorDaysQuota(2346.5, 1).permitted).toBe(false);
  });
});
