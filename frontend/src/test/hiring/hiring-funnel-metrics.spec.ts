import { describe, expect, it } from 'vitest';
import { computeHiringFunnelYield } from '../../services/hiring/hiring-funnel-metrics';

describe('computeHiringFunnelYield', () => {
  it('computes hiring funnel conversion percentages safely', () => {
    expect(computeHiringFunnelYield(200, 50, 20, 5, 4)).toEqual({
      screenRatePct: 25,
      interviewRatePct: 40,
      offerAcceptPct: 80,
    });
    expect(computeHiringFunnelYield(0, 0, 0, 0, 0)).toEqual({
      screenRatePct: 0,
      interviewRatePct: 0,
      offerAcceptPct: 0,
    });
  });
});
