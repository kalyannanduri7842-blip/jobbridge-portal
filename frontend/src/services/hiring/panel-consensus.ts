export function evaluatePanelConsensus(votes: readonly number[]) {
  if (votes.length === 0) throw new Error('At least one vote required');
  let sum = 0;
  let veto = false;
  for (const v of votes) {
    if (!Number.isInteger(v) || v < 1 || v > 4) throw new Error('Votes must be 1..4');
    if (v === 1) veto = true;
    sum += v;
  }
  const avgScore = Number((sum / votes.length).toFixed(2));
  const decision = veto ? 'DO_NOT_HIRE' : avgScore >= 3 ? 'EXTEND_OFFER' : 'HOLD_SECOND_ROUND';
  return { avgScore, hasStrongNoVeto: veto, decision };
}
