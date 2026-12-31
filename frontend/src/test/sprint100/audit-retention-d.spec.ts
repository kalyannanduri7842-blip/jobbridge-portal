import { describe, expect, it } from 'vitest';
import { classifyAuditRetentionD } from '../../services/sprint100/audit-retention-d';

describe('classifyAuditRetentionD', () => {
  it('flags healthy vs breach states for audit_retention_d', () => {
    expect(classifyAuditRetentionD('rec-1', 2190.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyAuditRetentionD('rec-2', 4527.0).severity).toBe('BREACH');
  });
});
