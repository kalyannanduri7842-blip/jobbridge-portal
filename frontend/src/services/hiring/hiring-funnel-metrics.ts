export function computeHiringFunnelYield(applied: number, screened: number, interviewed: number, offersExtended: number, hired: number) {
  if ([applied, screened, interviewed, offersExtended, hired].some((n) => n < 0)) throw new Error('Funnel counts cannot be negative');
  const pct = (n: number, d: number) => (d === 0 ? 0 : Number(((n / d) * 100).toFixed(2)));
  return {
    screenRatePct: pct(screened, applied),
    interviewRatePct: pct(interviewed, screened),
    offerAcceptPct: pct(hired, offersExtended),
  };
}
