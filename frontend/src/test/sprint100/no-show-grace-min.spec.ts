import { describe, expect, it } from 'vitest';
import { checkNoShowGraceMinQuota } from '../../services/sprint100/no-show-grace-min';

describe('checkNoShowGraceMinQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for no_show_grace_min', () => {
    expect(checkNoShowGraceMinQuota(15.0, 0).permitted).toBe(true);
    expect(checkNoShowGraceMinQuota(24.0, 1).permitted).toBe(false);
  });
});
