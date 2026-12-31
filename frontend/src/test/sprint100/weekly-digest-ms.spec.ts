import { describe, expect, it } from 'vitest';
import { assessWeeklyDigestMs } from '../../services/sprint100/weekly-digest-ms';

describe('assessWeeklyDigestMs', () => {
  it('verifies weekly_digest_ms compliance inside [20, 800] ms', () => {
    const ok = assessWeeklyDigestMs({ entityId: 'analytics-01', measured: 410.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessWeeklyDigestMs({ entityId: 'analytics-02', measured: 1035.0 }).compliant).toBe(false);
  });
});
