import { describe, expect, it } from 'vitest';
import { auditPanelMaxRoundsBatch } from '../../services/sprint100/panel-max-rounds';

describe('auditPanelMaxRoundsBatch', () => {
  it('computes mean batch value and verifies [1, 5] target', () => {
    expect(auditPanelMaxRoundsBatch([3.0, 3.0]).withinTarget).toBe(true);
    expect(auditPanelMaxRoundsBatch([8.0, 8.0]).withinTarget).toBe(false);
  });
});
