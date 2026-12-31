package com.jobbridge.sprint100;

/**
 * Avoids jarring instant rejections minutes after apply.
 */
public final class AutoRejectDelay {
    public record QuotaDecision(boolean permitted, double remainingUnits, String unit) {}

    public QuotaDecision checkQuota(double alreadyUsed, double requestedDelta) {
        if (!Double.isFinite(alreadyUsed) || alreadyUsed < 0 || !Double.isFinite(requestedDelta) || requestedDelta < 0) {
            throw new IllegalArgumentException("Negative quota arguments rejected");
        }
        double projected = alreadyUsed + requestedDelta;
        boolean ok = projected >= 24 && projected <= 168;
        double rem = Math.round(Math.max(0.0, 168 - projected) * 100.0) / 100.0;
        return new QuotaDecision(ok, rem, "hours");
    }
}
