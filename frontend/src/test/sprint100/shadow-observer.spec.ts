import { describe, expect, it } from 'vitest';
import { checkShadowObserverQuota } from '../../services/sprint100/shadow-observer';

describe('checkShadowObserverQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for shadow_observer', () => {
    expect(checkShadowObserverQuota(0.5, 0).permitted).toBe(true);
    expect(checkShadowObserverQuota(4.0, 1).permitted).toBe(false);
  });
});
