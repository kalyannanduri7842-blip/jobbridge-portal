import { describe, expect, it } from 'vitest';
import { checkJdWordFloorQuota } from '../../services/sprint100/jd-word-floor';

describe('checkJdWordFloorQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for jd_word_floor', () => {
    expect(checkJdWordFloorQuota(1040.0, 0).permitted).toBe(true);
    expect(checkJdWordFloorQuota(2577.0, 1).permitted).toBe(false);
  });
});
