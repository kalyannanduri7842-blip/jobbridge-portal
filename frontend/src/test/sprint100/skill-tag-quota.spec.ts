import { describe, expect, it } from 'vitest';
import { checkSkillTagQuotaQuota } from '../../services/sprint100/skill-tag-quota';

describe('checkSkillTagQuotaQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for skill_tag_quota', () => {
    expect(checkSkillTagQuotaQuota(14.0, 0).permitted).toBe(true);
    expect(checkSkillTagQuotaQuota(32.6, 1).permitted).toBe(false);
  });
});
