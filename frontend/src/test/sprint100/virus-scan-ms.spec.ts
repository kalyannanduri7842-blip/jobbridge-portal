import { describe, expect, it } from 'vitest';
import { auditVirusScanMsBatch } from '../../services/sprint100/virus-scan-ms';

describe('auditVirusScanMsBatch', () => {
  it('computes mean batch value and verifies [10, 500] target', () => {
    expect(auditVirusScanMsBatch([255.0, 255.0]).withinTarget).toBe(true);
    expect(auditVirusScanMsBatch([648.0, 648.0]).withinTarget).toBe(false);
  });
});
