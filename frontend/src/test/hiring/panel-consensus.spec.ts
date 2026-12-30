import { describe, expect, it } from 'vitest';
import { evaluatePanelConsensus } from '../../services/hiring/panel-consensus';

describe('evaluatePanelConsensus', () => {
  it('enforces single STRONG_NO veto even when panel mean is high', () => {
    expect(evaluatePanelConsensus([4, 4, 4, 1]).decision).toBe('DO_NOT_HIRE');
    expect(evaluatePanelConsensus([3, 4, 3]).decision).toBe('EXTEND_OFFER');
  });
});
