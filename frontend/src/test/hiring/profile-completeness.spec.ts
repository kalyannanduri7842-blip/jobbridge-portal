import { describe, expect, it } from 'vitest';
import { computeProfileCompletenessPct } from '../../services/hiring/profile-completeness';

describe('computeProfileCompletenessPct', () => {
  it('weights resume and skills heavily toward 100% completion', () => {
    expect(computeProfileCompletenessPct({ hasHeadline: true, hasBio: false, hasSkills: true, hasExperience: true, hasResume: true })).toBe(85);
  });
});
