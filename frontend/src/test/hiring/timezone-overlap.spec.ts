import { describe, expect, it } from 'vitest';
import { calculateWorkdayOverlapHours } from '../../services/hiring/timezone-overlap';

describe('calculateWorkdayOverlapHours', () => {
  it('computes shared core workday window cleanly', () => {
    expect(calculateWorkdayOverlapHours(5.5, 1.0)).toBe(4.5);
    expect(calculateWorkdayOverlapHours(-5.0, 5.5)).toBe(0);
  });
});
