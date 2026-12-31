import { describe, expect, it } from 'vitest';
import { assessDomainYrsFloor } from '../../services/sprint100/domain-yrs-floor';

describe('assessDomainYrsFloor', () => {
  it('verifies domain_yrs_floor compliance inside [2, 40] years', () => {
    const ok = assessDomainYrsFloor({ entityId: 'matching-01', measured: 21.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessDomainYrsFloor({ entityId: 'matching-02', measured: 52.4 }).compliant).toBe(false);
  });
});
