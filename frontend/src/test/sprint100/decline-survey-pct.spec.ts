import { describe, expect, it } from 'vitest';
import { assessDeclineSurveyPct } from '../../services/sprint100/decline-survey-pct';

describe('assessDeclineSurveyPct', () => {
  it('verifies decline_survey_pct compliance inside [80, 100] pct', () => {
    const ok = assessDeclineSurveyPct({ entityId: 'offers-01', measured: 90.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessDeclineSurveyPct({ entityId: 'offers-02', measured: 107.0 }).compliant).toBe(false);
  });
});
