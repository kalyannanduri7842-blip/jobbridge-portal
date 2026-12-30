import { describe, expect, it } from 'vitest';
import { checkReapplyCooldown } from '../../services/hiring/reapply-cooldown';

describe('checkReapplyCooldown', () => {
  it('blocks early re-application and returns remaining wait days', () => {
    expect(checkReapplyCooldown(40, 90)).toEqual({ eligible: false, daysRemaining: 50 });
    expect(checkReapplyCooldown(95, 90)).toEqual({ eligible: true, daysRemaining: 0 });
  });
});
