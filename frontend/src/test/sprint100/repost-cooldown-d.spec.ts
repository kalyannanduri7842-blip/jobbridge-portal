import { describe, expect, it } from 'vitest';
import { checkRepostCooldownDQuota } from '../../services/sprint100/repost-cooldown-d';

describe('checkRepostCooldownDQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for repost_cooldown_d', () => {
    expect(checkRepostCooldownDQuota(189.5, 0).permitted).toBe(true);
    expect(checkRepostCooldownDQuota(471.3, 1).permitted).toBe(false);
  });
});
