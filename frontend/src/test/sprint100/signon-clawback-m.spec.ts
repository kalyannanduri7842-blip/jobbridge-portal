import { describe, expect, it } from 'vitest';
import { checkSignonClawbackMQuota } from '../../services/sprint100/signon-clawback-m';

describe('checkSignonClawbackMQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for signon_clawback_m', () => {
    expect(checkSignonClawbackMQuota(9.0, 0).permitted).toBe(true);
    expect(checkSignonClawbackMQuota(15.0, 1).permitted).toBe(false);
  });
});
