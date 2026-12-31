import { describe, expect, it } from 'vitest';
import { checkNpsCandidateMinQuota } from '../../services/sprint100/nps-candidate-min';

describe('checkNpsCandidateMinQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for nps_candidate_min', () => {
    expect(checkNpsCandidateMinQuota(70.0, 0).permitted).toBe(true);
    expect(checkNpsCandidateMinQuota(119.0, 1).permitted).toBe(false);
  });
});
