import { describe, expect, it } from 'vitest';
import { assessBgcClearLeadD } from '../../services/sprint100/bgc-clear-lead-d';

describe('assessBgcClearLeadD', () => {
  it('verifies bgc_clear_lead_d compliance inside [7, 45] days', () => {
    const ok = assessBgcClearLeadD({ entityId: 'offers-01', measured: 26.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessBgcClearLeadD({ entityId: 'offers-02', measured: 57.4 }).compliant).toBe(false);
  });
});
