package com.jobbridge.sprint100;

/**
 * Sustains instant interactive board filtering.
 */
public final class SearchP95Ms {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for SearchP95Ms");
        }
        double pct = 180 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 180)) * 10000.0) / 100.0;
        String severity = observed > 180 ? "BREACH" : (observed < 5 ? "BELOW_FLOOR" : (observed >= 136.25 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
