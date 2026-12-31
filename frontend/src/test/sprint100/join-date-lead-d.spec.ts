import { describe, expect, it } from 'vitest';
import { checkJoinDateLeadDQuota } from '../../services/sprint100/join-date-lead-d';

describe('checkJoinDateLeadDQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for join_date_lead_d', () => {
    expect(checkJoinDateLeadDQuota(63.5, 0).permitted).toBe(true);
    expect(checkJoinDateLeadDQuota(154.9, 1).permitted).toBe(false);
  });
});
