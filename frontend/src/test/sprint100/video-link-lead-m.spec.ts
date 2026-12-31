import { describe, expect, it } from 'vitest';
import { assessVideoLinkLeadM } from '../../services/sprint100/video-link-lead-m';

describe('assessVideoLinkLeadM', () => {
  it('verifies video_link_lead_m compliance inside [60, 1440] minutes', () => {
    const ok = assessVideoLinkLeadM({ entityId: 'interviews-01', measured: 750.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessVideoLinkLeadM({ entityId: 'interviews-02', measured: 1855.0 }).compliant).toBe(false);
  });
});
