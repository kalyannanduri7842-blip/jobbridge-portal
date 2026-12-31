import { describe, expect, it } from 'vitest';
import { assessSigningWindowD } from '../../services/sprint100/signing-window-d';

describe('assessSigningWindowD', () => {
  it('verifies signing_window_d compliance inside [5, 14] days', () => {
    const ok = assessSigningWindowD({ entityId: 'offers-01', measured: 9.5 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessSigningWindowD({ entityId: 'offers-02', measured: 17.7 }).compliant).toBe(false);
  });
});
