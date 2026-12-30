package com.jobbridge.hiring;

public final class SalaryBandAlignment {
    public record BandFit(boolean overlaps, double midpointDeltaPct) {}

    public BandFit evaluate(double roleMin, double roleMax, double candMin, double candMax) {
        if (roleMin < 0 || roleMax < roleMin || candMin < 0 || candMax < candMin) {
            throw new IllegalArgumentException("Invalid compensation bounds");
        }
        boolean overlaps = Math.max(roleMin, candMin) <= Math.min(roleMax, candMax);
        double roleMid = (roleMin + roleMax) / 2.0;
        double candMid = (candMin + candMax) / 2.0;
        double delta = roleMid == 0 ? 0.0 : Math.round(((candMid - roleMid) / roleMid) * 10000.0) / 100.0;
        return new BandFit(overlaps, delta);
    }
}
