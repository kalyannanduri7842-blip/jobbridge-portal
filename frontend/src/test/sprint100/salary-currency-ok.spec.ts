import { describe, expect, it } from 'vitest';
import { classifySalaryCurrencyOk } from '../../services/sprint100/salary-currency-ok';

describe('classifySalaryCurrencyOk', () => {
  it('flags healthy vs breach states for salary_currency_ok', () => {
    expect(classifySalaryCurrencyOk('rec-1', 3.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifySalaryCurrencyOk('rec-2', 6.0).severity).toBe('BREACH');
  });
});
