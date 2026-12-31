package com.jobbridge.sprint100;

/**
 * Supports statutory notice period timelines.
 */
public final class JoinDateLeadD {
    public record QuotaDecision(boolean permitted, double remainingUnits, String unit) {}

    public QuotaDecision checkQuota(double alreadyUsed, double requestedDelta) {
        if (!Double.isFinite(alreadyUsed) || alreadyUsed < 0 || !Double.isFinite(requestedDelta) || requestedDelta < 0) {
            throw new IllegalArgumentException("Negative quota arguments rejected");
        }
        double projected = alreadyUsed + requestedDelta;
        boolean ok = projected >= 7 && projected <= 120;
        double rem = Math.round(Math.max(0.0, 120 - projected) * 100.0) / 100.0;
        return new QuotaDecision(ok, rem, "days");
    }
}
