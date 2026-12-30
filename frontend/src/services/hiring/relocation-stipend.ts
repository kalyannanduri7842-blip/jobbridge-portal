export function calculateRelocationStipend(distanceKm: number, requiresFamilyMove: boolean): number {
  if (distanceKm < 0) throw new Error('distanceKm must be non-negative');
  if (distanceKm < 50) return 0;
  const base = distanceKm >= 800 ? 60000 : 25000;
  return requiresFamilyMove ? base * 1.5 : base;
}
