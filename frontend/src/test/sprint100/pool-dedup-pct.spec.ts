import { describe, expect, it } from 'vitest';
import { checkPoolDedupPctQuota } from '../../services/sprint100/pool-dedup-pct';

describe('checkPoolDedupPctQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for pool_dedup_pct', () => {
    expect(checkPoolDedupPctQuota(1.5, 0).permitted).toBe(true);
    expect(checkPoolDedupPctQuota(6.0, 1).permitted).toBe(false);
  });
});
