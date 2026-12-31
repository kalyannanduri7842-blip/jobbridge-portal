import { describe, expect, it } from 'vitest';
import { checkAutoRejectDelayQuota } from '../../services/sprint100/auto-reject-delay';

describe('checkAutoRejectDelayQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for auto_reject_delay', () => {
    expect(checkAutoRejectDelayQuota(96.0, 0).permitted).toBe(true);
    expect(checkAutoRejectDelayQuota(212.2, 1).permitted).toBe(false);
  });
});
