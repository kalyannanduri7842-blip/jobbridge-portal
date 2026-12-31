import { describe, expect, it } from 'vitest';
import { checkDupEmailWindowQuota } from '../../services/sprint100/dup-email-window';

describe('checkDupEmailWindowQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for dup_email_window', () => {
    expect(checkDupEmailWindowQuota(227.5, 0).permitted).toBe(true);
    expect(checkDupEmailWindowQuota(448.5, 1).permitted).toBe(false);
  });
});
