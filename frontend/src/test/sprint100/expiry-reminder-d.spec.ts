import { describe, expect, it } from 'vitest';
import { classifyExpiryReminderD } from '../../services/sprint100/expiry-reminder-d';

describe('classifyExpiryReminderD', () => {
  it('flags healthy vs breach states for expiry_reminder_d', () => {
    expect(classifyExpiryReminderD('rec-1', 3.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyExpiryReminderD('rec-2', 8.0).severity).toBe('BREACH');
  });
});
