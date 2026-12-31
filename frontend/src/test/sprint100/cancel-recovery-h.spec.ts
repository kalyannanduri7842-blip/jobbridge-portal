import { describe, expect, it } from 'vitest';
import { classifyCancelRecoveryH } from '../../services/sprint100/cancel-recovery-h';

describe('classifyCancelRecoveryH', () => {
  it('flags healthy vs breach states for cancel_recovery_h', () => {
    expect(classifyCancelRecoveryH('rec-1', 24.5).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyCancelRecoveryH('rec-2', 63.1).severity).toBe('BREACH');
  });
});
