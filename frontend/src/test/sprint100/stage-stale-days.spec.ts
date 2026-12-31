import { describe, expect, it } from 'vitest';
import { assessStageStaleDays } from '../../services/sprint100/stage-stale-days';

describe('assessStageStaleDays', () => {
  it('verifies stage_stale_days compliance inside [0, 10] days', () => {
    const ok = assessStageStaleDays({ entityId: 'applications-01', measured: 5.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessStageStaleDays({ entityId: 'applications-02', measured: 14.0 }).compliant).toBe(false);
  });
});
