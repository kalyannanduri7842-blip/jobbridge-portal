import { describe, expect, it } from 'vitest';
import { assessQualityOfHire } from '../../services/sprint100/quality-of-hire';

describe('assessQualityOfHire', () => {
  it('verifies quality_of_hire compliance inside [90, 100] pct', () => {
    const ok = assessQualityOfHire({ entityId: 'analytics-01', measured: 95.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessQualityOfHire({ entityId: 'analytics-02', measured: 104.0 }).compliant).toBe(false);
  });
});
