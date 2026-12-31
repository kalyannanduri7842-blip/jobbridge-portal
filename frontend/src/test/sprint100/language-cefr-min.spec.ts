import { describe, expect, it } from 'vitest';
import { checkLanguageCefrMinQuota } from '../../services/sprint100/language-cefr-min';

describe('checkLanguageCefrMinQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for language_cefr_min', () => {
    expect(checkLanguageCefrMinQuota(85.0, 0).permitted).toBe(true);
    expect(checkLanguageCefrMinQuota(110.0, 1).permitted).toBe(false);
  });
});
