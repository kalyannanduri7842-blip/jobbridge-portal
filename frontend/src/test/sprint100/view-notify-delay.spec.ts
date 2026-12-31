import { describe, expect, it } from 'vitest';
import { assessViewNotifyDelay } from '../../services/sprint100/view-notify-delay';

describe('assessViewNotifyDelay', () => {
  it('verifies view_notify_delay compliance inside [6, 48] hours', () => {
    const ok = assessViewNotifyDelay({ entityId: 'jobseeker-01', measured: 27.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessViewNotifyDelay({ entityId: 'jobseeker-02', measured: 61.6 }).compliant).toBe(false);
  });
});
