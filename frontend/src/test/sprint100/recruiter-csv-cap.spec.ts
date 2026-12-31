import { describe, expect, it } from 'vitest';
import { assessRecruiterCsvCap } from '../../services/sprint100/recruiter-csv-cap';

describe('assessRecruiterCsvCap', () => {
  it('verifies recruiter_csv_cap compliance inside [1, 50] exports', () => {
    const ok = assessRecruiterCsvCap({ entityId: 'security-01', measured: 25.5 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessRecruiterCsvCap({ entityId: 'security-02', measured: 65.7 }).compliant).toBe(false);
  });
});
