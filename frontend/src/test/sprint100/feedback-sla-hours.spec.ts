import { describe, expect, it } from 'vitest';
import { checkFeedbackSlaHoursQuota } from '../../services/sprint100/feedback-sla-hours';

describe('checkFeedbackSlaHoursQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for feedback_sla_hours', () => {
    expect(checkFeedbackSlaHoursQuota(12.0, 0).permitted).toBe(true);
    expect(checkFeedbackSlaHoursQuota(32.2, 1).permitted).toBe(false);
  });
});
