import { describe, expect, it } from 'vitest';
import { canSubmitJobApplication } from '../../services/hiring/apply-rate-limiter';

describe('canSubmitJobApplication', () => {
  it('expires older submissions cleanly and enforces hourly cap', () => {
    expect(canSubmitJobApplication([100, 4800, 4900], 5000, 2)).toBe(false);
    expect(canSubmitJobApplication([100, 4900], 5000, 2)).toBe(true);
  });
});
