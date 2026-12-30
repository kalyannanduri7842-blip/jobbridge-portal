package com.jobbridge.hiring;

public final class TimezoneOverlapCalculator {
    public double overlappingHours(double teamUtcOffset, double candUtcOffset) {
        double diff = Math.abs(teamUtcOffset - candUtcOffset);
        return Math.max(0.0, Math.round((9.0 - diff) * 100.0) / 100.0);
    }
}
