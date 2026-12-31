package com.jobbridge.sprint100;

/**
 * Tracks process friction in competitive markets.
 */
public final class WithdrawAuditD {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for WithdrawAuditD");
        }
        double pct = 730 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 730)) * 10000.0) / 100.0;
        String severity = observed > 730 ? "BREACH" : (observed < 90 ? "BELOW_FLOOR" : (observed >= 570.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
