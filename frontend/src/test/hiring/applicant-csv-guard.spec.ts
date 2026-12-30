import { describe, expect, it } from 'vitest';
import { sanitizeApplicantCsvCell } from '../../services/hiring/applicant-csv-guard';

describe('sanitizeApplicantCsvCell', () => {
  it('neutralizes formula cells in exported candidate sheets', () => {
    expect(sanitizeApplicantCsvCell('@cmd("calc")')).toBe('"\'@cmd(""calc"")"');
  });
});
