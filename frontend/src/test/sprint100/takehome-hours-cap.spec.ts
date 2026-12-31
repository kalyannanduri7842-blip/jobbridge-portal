import { describe, expect, it } from 'vitest';
import { assessTakehomeHoursCap } from '../../services/sprint100/takehome-hours-cap';

describe('assessTakehomeHoursCap', () => {
  it('verifies takehome_hours_cap compliance inside [1, 4] hours', () => {
    const ok = assessTakehomeHoursCap({ entityId: 'interviews-01', measured: 2.5 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessTakehomeHoursCap({ entityId: 'interviews-02', measured: 7.0 }).compliant).toBe(false);
  });
});
