export function evaluateSalaryBandFit(roleMin: number, roleMax: number, candMin: number, candMax: number) {
  if (roleMin < 0 || roleMax < roleMin || candMin < 0 || candMax < candMin) {
    throw new Error('Invalid compensation range');
  }
  const overlaps = Math.max(roleMin, candMin) <= Math.min(roleMax, candMax);
  const roleMid = (roleMin + roleMax) / 2;
  const candMid = (candMin + candMax) / 2;
  const midpointDeltaPct = roleMid === 0 ? 0 : Number((((candMid - roleMid) / roleMid) * 100).toFixed(2));
  return { overlaps, midpointDeltaPct };
}
