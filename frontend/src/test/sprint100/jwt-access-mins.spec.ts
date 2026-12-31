import { describe, expect, it } from 'vitest';
import { checkJwtAccessMinsQuota } from '../../services/sprint100/jwt-access-mins';

describe('checkJwtAccessMinsQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for jwt_access_mins', () => {
    expect(checkJwtAccessMinsQuota(17.5, 0).permitted).toBe(true);
    expect(checkJwtAccessMinsQuota(38.5, 1).permitted).toBe(false);
  });
});
