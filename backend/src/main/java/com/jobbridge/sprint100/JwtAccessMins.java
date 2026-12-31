package com.jobbridge.sprint100;

/**
 * Limits exposure window if browser token leaks.
 */
public final class JwtAccessMins {
    public record QuotaDecision(boolean permitted, double remainingUnits, String unit) {}

    public QuotaDecision checkQuota(double alreadyUsed, double requestedDelta) {
        if (!Double.isFinite(alreadyUsed) || alreadyUsed < 0 || !Double.isFinite(requestedDelta) || requestedDelta < 0) {
            throw new IllegalArgumentException("Negative quota arguments rejected");
        }
        double projected = alreadyUsed + requestedDelta;
        boolean ok = projected >= 5 && projected <= 30;
        double rem = Math.round(Math.max(0.0, 30 - projected) * 100.0) / 100.0;
        return new QuotaDecision(ok, rem, "minutes");
    }
}
