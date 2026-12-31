import { describe, expect, it } from 'vitest';
import { checkPwMinEntropyQuota } from '../../services/sprint100/pw-min-entropy';

describe('checkPwMinEntropyQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for pw_min_entropy', () => {
    expect(checkPwMinEntropyQuota(69.0, 0).permitted).toBe(true);
    expect(checkPwMinEntropyQuota(164.4, 1).permitted).toBe(false);
  });
});
