package com.jobbridge.hiring;

public final class RelocationStipendCalculator {
    public double calculate(double distanceKm, boolean requiresFamilyMove) {
        if (distanceKm < 0) throw new IllegalArgumentException("distanceKm must be non-negative");
        if (distanceKm < 50.0) return 0.0;
        double base = distanceKm >= 800.0 ? 60000.0 : 25000.0;
        return requiresFamilyMove ? base * 1.5 : base;
    }
}
