import { describe, expect, it } from 'vitest';
import { classifyExperienceBand } from '../../services/hiring/experience-band';

describe('classifyExperienceBand', () => {
  it('classifies seniority bands cleanly', () => {
    expect(classifyExperienceBand(4, 3, 6)).toBe('STRONG_FIT');
    expect(classifyExperienceBand(1.5, 3, 6)).toBe('UNDER_QUALIFIED');
    expect(classifyExperienceBand(9, 3, 6)).toBe('OVER_QUALIFIED');
  });
});
