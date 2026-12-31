import { describe, expect, it } from 'vitest';
import { checkRefCheckCountQuota } from '../../services/sprint100/ref-check-count';

describe('checkRefCheckCountQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for ref_check_count', () => {
    expect(checkRefCheckCountQuota(2.5, 0).permitted).toBe(true);
    expect(checkRefCheckCountQuota(6.0, 1).permitted).toBe(false);
  });
});
