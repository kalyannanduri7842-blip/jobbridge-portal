import { describe, expect, it } from 'vitest';
import { redactForBlindReview } from '../../services/hiring/blind-review-mask';

describe('redactForBlindReview', () => {
  it('strips email and telephone PII from initial screening packets', () => {
    expect(redactForBlindReview('Contact me at dev@mail.com or +91 98765 43210')).toBe(
      'Contact me at [REDACTED_EMAIL] or [REDACTED_PHONE]'
    );
  });
});
