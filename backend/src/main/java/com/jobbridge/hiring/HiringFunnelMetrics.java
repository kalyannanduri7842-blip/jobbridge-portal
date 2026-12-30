package com.jobbridge.hiring;

public final class HiringFunnelMetrics {
    public record FunnelYield(double screenRatePct, double interviewRatePct, double offerAcceptPct) {}

    public FunnelYield compute(int applied, int screened, int interviewed, int offersExtended, int hired) {
        if (applied < 0 || screened < 0 || interviewed < 0 || offersExtended < 0 || hired < 0) {
            throw new IllegalArgumentException("Funnel counts cannot be negative");
        }
        double sr = applied == 0 ? 0.0 : Math.round(((double) screened / applied) * 10000.0) / 100.0;
        double ir = screened == 0 ? 0.0 : Math.round(((double) interviewed / screened) * 10000.0) / 100.0;
        double or = offersExtended == 0 ? 0.0 : Math.round(((double) hired / offersExtended) * 10000.0) / 100.0;
        return new FunnelYield(sr, ir, or);
    }
}
