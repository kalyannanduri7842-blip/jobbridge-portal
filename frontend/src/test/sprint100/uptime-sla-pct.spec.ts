import { describe, expect, it } from 'vitest';
import { auditUptimeSlaPctBatch } from '../../services/sprint100/uptime-sla-pct';

describe('auditUptimeSlaPctBatch', () => {
  it('computes mean batch value and verifies [99.9, 100] target', () => {
    expect(auditUptimeSlaPctBatch([99.95, 99.95]).withinTarget).toBe(true);
    expect(auditUptimeSlaPctBatch([103.0, 103.0]).withinTarget).toBe(false);
  });
});
