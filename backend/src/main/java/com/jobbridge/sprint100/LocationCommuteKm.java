package com.jobbridge.sprint100;

/**
 * Reduces early offer declines caused by long commutes.
 */
public final class LocationCommuteKm {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for LocationCommuteKm");
        }
        double pct = 45 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 45)) * 10000.0) / 100.0;
        String severity = observed > 45 ? "BREACH" : (observed < 0 ? "BELOW_FLOOR" : (observed >= 33.75 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
