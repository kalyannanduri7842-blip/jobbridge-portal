import { describe, expect, it } from 'vitest';
import { auditCertExpiryDaysBatch } from '../../services/sprint100/cert-expiry-days';

describe('auditCertExpiryDaysBatch', () => {
  it('computes mean batch value and verifies [30, 1095] target', () => {
    expect(auditCertExpiryDaysBatch([562.5, 562.5]).withinTarget).toBe(true);
    expect(auditCertExpiryDaysBatch([1415.5, 1415.5]).withinTarget).toBe(false);
  });
});
