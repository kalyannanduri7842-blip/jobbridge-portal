import { describe, expect, it } from 'vitest';
import { auditSalaryDiscloseBatch } from '../../services/sprint100/salary-disclose';

describe('auditSalaryDiscloseBatch', () => {
  it('computes mean batch value and verifies [95, 100] target', () => {
    expect(auditSalaryDiscloseBatch([97.5, 97.5]).withinTarget).toBe(true);
    expect(auditSalaryDiscloseBatch([103.0, 103.0]).withinTarget).toBe(false);
  });
});
