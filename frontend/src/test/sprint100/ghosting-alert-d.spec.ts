import { describe, expect, it } from 'vitest';
import { classifyGhostingAlertD } from '../../services/sprint100/ghosting-alert-d';

describe('classifyGhostingAlertD', () => {
  it('flags healthy vs breach states for ghosting_alert_d', () => {
    expect(classifyGhostingAlertD('rec-1', 3.5).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyGhostingAlertD('rec-2', 10.1).severity).toBe('BREACH');
  });
});
