import { describe, expect, it } from 'vitest';
import { assessRemoteCountryCap } from '../../services/sprint100/remote-country-cap';

describe('assessRemoteCountryCap', () => {
  it('verifies remote_country_cap compliance inside [1, 25] countries', () => {
    const ok = assessRemoteCountryCap({ entityId: 'jobs-01', measured: 13.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessRemoteCountryCap({ entityId: 'jobs-02', measured: 33.2 }).compliant).toBe(false);
  });
});
