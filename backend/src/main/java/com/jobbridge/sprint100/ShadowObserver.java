package com.jobbridge.sprint100;

/**
 * Prevents intimidating multi-observer interview calls.
 */
public final class ShadowObserver {
    public record QuotaDecision(boolean permitted, double remainingUnits, String unit) {}

    public QuotaDecision checkQuota(double alreadyUsed, double requestedDelta) {
        if (!Double.isFinite(alreadyUsed) || alreadyUsed < 0 || !Double.isFinite(requestedDelta) || requestedDelta < 0) {
            throw new IllegalArgumentException("Negative quota arguments rejected");
        }
        double projected = alreadyUsed + requestedDelta;
        boolean ok = projected >= 0 && projected <= 1;
        double rem = Math.round(Math.max(0.0, 1 - projected) * 100.0) / 100.0;
        return new QuotaDecision(ok, rem, "observers");
    }
}
