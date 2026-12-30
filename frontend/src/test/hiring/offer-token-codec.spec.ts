import { describe, expect, it } from 'vitest';
import { isValidOfferAcceptanceToken } from '../../services/hiring/offer-token-codec';

describe('isValidOfferAcceptanceToken', () => {
  it('validates unexpired offer tokens and rejects stale expiry', () => {
    expect(isValidOfferAcceptanceToken('JBO1|APP-001245|2027-01-10|abcdef0123456789', '2026-12-30')).toBe(true);
    expect(isValidOfferAcceptanceToken('JBO1|APP-001245|2026-12-10|abcdef0123456789', '2026-12-30')).toBe(false);
  });
});
