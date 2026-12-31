import { describe, expect, it } from 'vitest';
import { assessPortfolioUrlMs } from '../../services/sprint100/portfolio-url-ms';

describe('assessPortfolioUrlMs', () => {
  it('verifies portfolio_url_ms compliance inside [10, 900] ms', () => {
    const ok = assessPortfolioUrlMs({ entityId: 'matching-01', measured: 455.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessPortfolioUrlMs({ entityId: 'matching-02', measured: 1168.0 }).compliant).toBe(false);
  });
});
