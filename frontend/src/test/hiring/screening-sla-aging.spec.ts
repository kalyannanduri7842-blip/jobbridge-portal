import { describe, expect, it } from 'vitest';
import { classifyScreeningAging } from '../../services/hiring/screening-sla-aging';

describe('classifyScreeningAging', () => {
  it('tracks 7-day candidate response SLA states', () => {
    expect(classifyScreeningAging(2)).toBe('FRESH');
    expect(classifyScreeningAging(6)).toBe('DUE_SOON');
    expect(classifyScreeningAging(9)).toBe('SLA_BREACHED');
  });
});
