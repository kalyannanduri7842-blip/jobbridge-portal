import { describe, expect, it } from 'vitest';
import { computeSkillMatch } from '../../services/hiring/skill-match-score';

describe('computeSkillMatch', () => {
  it('computes case-insensitive match percentage and lists gaps', () => {
    const res = computeSkillMatch(['Java', 'Spring Boot', 'Docker', 'SQL'], ['java', 'sql', 'React']);
    expect(res.matchPct).toBe(50);
    expect(res.missingSkills).toEqual(['Spring Boot', 'Docker']);
  });
});
