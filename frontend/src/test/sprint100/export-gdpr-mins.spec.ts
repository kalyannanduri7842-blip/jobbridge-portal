import { describe, expect, it } from 'vitest';
import { auditExportGdprMinsBatch } from '../../services/sprint100/export-gdpr-mins';

describe('auditExportGdprMinsBatch', () => {
  it('computes mean batch value and verifies [1, 5] target', () => {
    expect(auditExportGdprMinsBatch([3.0, 3.0]).withinTarget).toBe(true);
    expect(auditExportGdprMinsBatch([8.0, 8.0]).withinTarget).toBe(false);
  });
});
