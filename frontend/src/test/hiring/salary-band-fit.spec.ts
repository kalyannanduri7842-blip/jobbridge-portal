import { describe, expect, it } from 'vitest';
import { evaluateSalaryBandFit } from '../../services/hiring/salary-band-fit';

describe('evaluateSalaryBandFit', () => {
  it('detects overlapping vs out-of-budget candidate expectations', () => {
    expect(evaluateSalaryBandFit(120000, 150000, 135000, 165000).overlaps).toBe(true);
    expect(evaluateSalaryBandFit(120000, 150000, 170000, 190000).overlaps).toBe(false);
  });
});
