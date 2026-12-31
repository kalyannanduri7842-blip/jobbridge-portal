import { describe, expect, it } from 'vitest';
import { assessCorsOriginLock } from '../../services/sprint100/cors-origin-lock';

describe('assessCorsOriginLock', () => {
  it('verifies cors_origin_lock compliance inside [0, 0] wildcards', () => {
    const ok = assessCorsOriginLock({ entityId: 'security-01', measured: 0.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessCorsOriginLock({ entityId: 'security-02', measured: 3.0 }).compliant).toBe(false);
  });
});
