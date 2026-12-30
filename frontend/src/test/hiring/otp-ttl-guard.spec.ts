import { describe, expect, it } from 'vitest';
import { checkOtpWindow } from '../../services/hiring/otp-ttl-guard';

describe('checkOtpWindow', () => {
  it('enforces 15-minute TTL and 5-attempt lockout', () => {
    expect(checkOtpWindow(1000, 1500, 1)).toBe('VALID_WINDOW');
    expect(checkOtpWindow(1000, 2000, 0)).toBe('EXPIRED');
    expect(checkOtpWindow(1000, 1200, 5)).toBe('LOCKED_MAX_ATTEMPTS');
  });
});
