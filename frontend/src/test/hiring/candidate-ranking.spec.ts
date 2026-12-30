import { describe, expect, it } from 'vitest';
import { scoreShortlistCandidate } from '../../services/hiring/candidate-ranking';

describe('scoreShortlistCandidate', () => {
  it('scores immediate-joiner strong candidates near top of shortlist', () => {
    expect(scoreShortlistCandidate(90, 85, 0)).toBe(89.5);
    expect(scoreShortlistCandidate(90, 85, 90)).toBe(74.5);
  });
});
