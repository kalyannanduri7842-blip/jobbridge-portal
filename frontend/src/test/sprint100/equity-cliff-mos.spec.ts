import { describe, expect, it } from 'vitest';
import { classifyEquityCliffMos } from '../../services/sprint100/equity-cliff-mos';

describe('classifyEquityCliffMos', () => {
  it('flags healthy vs breach states for equity_cliff_mos', () => {
    expect(classifyEquityCliffMos('rec-1', 12.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyEquityCliffMos('rec-2', 15.0).severity).toBe('BREACH');
  });
});
