import { describe, expect, it } from 'vitest';
import { assessSponsoredCpcCap } from '../../services/sprint100/sponsored-cpc-cap';

describe('assessSponsoredCpcCap', () => {
  it('verifies sponsored_cpc_cap compliance inside [0, 105] pct', () => {
    const ok = assessSponsoredCpcCap({ entityId: 'jobs-01', measured: 52.5 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessSponsoredCpcCap({ entityId: 'jobs-02', measured: 137.5 }).compliant).toBe(false);
  });
});
