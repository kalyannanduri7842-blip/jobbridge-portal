package com.jobbridge.sprint100;

/**
 * Tracks equitable shortlist funnel health.
 */
public final class DiversitySlate {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for DiversitySlate");
        }
        double pct = 100 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 100)) * 10000.0) / 100.0;
        String severity = observed > 100 ? "BREACH" : (observed < 80 ? "BELOW_FLOOR" : (observed >= 95.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
