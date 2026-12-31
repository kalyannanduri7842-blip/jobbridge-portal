import { describe, expect, it } from 'vitest';
import { classifySalaryParityPct } from '../../services/sprint100/salary-parity-pct';

describe('classifySalaryParityPct', () => {
  it('flags healthy vs breach states for salary_parity_pct', () => {
    expect(classifySalaryParityPct('rec-1', 20.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifySalaryParityPct('rec-2', 45.0).severity).toBe('BREACH');
  });
});
