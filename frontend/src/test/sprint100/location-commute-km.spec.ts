import { describe, expect, it } from 'vitest';
import { classifyLocationCommuteKm } from '../../services/sprint100/location-commute-km';

describe('classifyLocationCommuteKm', () => {
  it('flags healthy vs breach states for location_commute_km', () => {
    expect(classifyLocationCommuteKm('rec-1', 22.5).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyLocationCommuteKm('rec-2', 59.5).severity).toBe('BREACH');
  });
});
