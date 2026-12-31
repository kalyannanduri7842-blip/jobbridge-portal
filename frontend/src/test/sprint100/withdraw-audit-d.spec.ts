import { describe, expect, it } from 'vitest';
import { classifyWithdrawAuditD } from '../../services/sprint100/withdraw-audit-d';

describe('classifyWithdrawAuditD', () => {
  it('flags healthy vs breach states for withdraw_audit_d', () => {
    expect(classifyWithdrawAuditD('rec-1', 410.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyWithdrawAuditD('rec-2', 923.0).severity).toBe('BREACH');
  });
});
