import { describe, expect, it } from 'vitest';
import { assessHeadlineLength } from '../../services/sprint100/headline-length';

describe('assessHeadlineLength', () => {
  it('verifies headline_length compliance inside [15, 120] chars', () => {
    const ok = assessHeadlineLength({ entityId: 'jobseeker-01', measured: 67.5 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessHeadlineLength({ entityId: 'jobseeker-02', measured: 152.5 }).compliant).toBe(false);
  });
});
