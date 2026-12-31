import { describe, expect, it } from 'vitest';
import { checkUrgentTagQuotaQuota } from '../../services/sprint100/urgent-tag-quota';

describe('checkUrgentTagQuotaQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for urgent_tag_quota', () => {
    expect(checkUrgentTagQuotaQuota(10.0, 0).permitted).toBe(true);
    expect(checkUrgentTagQuotaQuota(27.0, 1).permitted).toBe(false);
  });
});
