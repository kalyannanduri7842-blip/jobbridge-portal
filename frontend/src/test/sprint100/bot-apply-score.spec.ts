import { describe, expect, it } from 'vitest';
import { assessBotApplyScore } from '../../services/sprint100/bot-apply-score';

describe('assessBotApplyScore', () => {
  it('verifies bot_apply_score compliance inside [0.5, 1.0] score', () => {
    const ok = assessBotApplyScore({ entityId: 'security-01', measured: 0.75 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessBotApplyScore({ entityId: 'security-02', measured: 4.0 }).compliant).toBe(false);
  });
});
