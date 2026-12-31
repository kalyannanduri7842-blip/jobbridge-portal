package com.jobbridge.sprint100;

/**
 * Prevents losing finalists to slow internal approvals.
 */
public final class OfferApprovalH {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for OfferApprovalH");
        }
        double pct = 36 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 36)) * 10000.0) / 100.0;
        String severity = observed > 36 ? "BREACH" : (observed < 1 ? "BELOW_FLOOR" : (observed >= 27.25 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
