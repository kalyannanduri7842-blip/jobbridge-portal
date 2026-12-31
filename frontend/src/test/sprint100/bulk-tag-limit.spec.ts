import { describe, expect, it } from 'vitest';
import { assessBulkTagLimit } from '../../services/sprint100/bulk-tag-limit';

describe('assessBulkTagLimit', () => {
  it('verifies bulk_tag_limit compliance inside [1, 200] records', () => {
    const ok = assessBulkTagLimit({ entityId: 'applications-01', measured: 100.5 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessBulkTagLimit({ entityId: 'applications-02', measured: 260.7 }).compliant).toBe(false);
  });
});
