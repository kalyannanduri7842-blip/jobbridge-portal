import { describe, expect, it } from 'vitest';
import { checkTimeToFillDaysQuota } from '../../services/sprint100/time-to-fill-days';

describe('checkTimeToFillDaysQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for time_to_fill_days', () => {
    expect(checkTimeToFillDaysQuota(25.0, 0).permitted).toBe(true);
    expect(checkTimeToFillDaysQuota(58.0, 1).permitted).toBe(false);
  });
});
