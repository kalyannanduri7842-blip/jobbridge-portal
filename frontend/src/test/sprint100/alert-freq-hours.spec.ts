import { describe, expect, it } from 'vitest';
import { checkAlertFreqHoursQuota } from '../../services/sprint100/alert-freq-hours';

describe('checkAlertFreqHoursQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for alert_freq_hours', () => {
    expect(checkAlertFreqHoursQuota(96.0, 0).permitted).toBe(true);
    expect(checkAlertFreqHoursQuota(212.2, 1).permitted).toBe(false);
  });
});
