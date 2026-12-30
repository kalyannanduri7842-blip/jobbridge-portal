import { describe, expect, it } from 'vitest';
import { evaluatePostingState } from '../../services/hiring/job-expiry-window';

describe('evaluatePostingState', () => {
  it('auto-closes expired or full job postings', () => {
    expect(evaluatePostingState('2026-12-30', '2026-12-29', 10, 100)).toBe('CLOSED_EXPIRED');
    expect(evaluatePostingState('2026-12-28', '2026-12-31', 100, 100)).toBe('CLOSED_QUOTA_FILLED');
    expect(evaluatePostingState('2026-12-28', '2026-12-31', 42, 100)).toBe('ACCEPTING_APPLICATIONS');
  });
});
