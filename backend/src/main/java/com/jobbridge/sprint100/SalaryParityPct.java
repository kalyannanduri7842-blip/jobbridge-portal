package com.jobbridge.sprint100;

/**
 * Maintains fair transparent published pay equity bands.
 */
public final class SalaryParityPct {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for SalaryParityPct");
        }
        double pct = 35 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 35)) * 10000.0) / 100.0;
        String severity = observed > 35 ? "BREACH" : (observed < 5 ? "BELOW_FLOOR" : (observed >= 27.5 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
