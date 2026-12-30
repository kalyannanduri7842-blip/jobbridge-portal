package com.jobbridge.hiring;

import java.util.List;

public final class PanelConsensusEvaluator {
    public record Consensus(double avgScore, boolean hasStrongNoVeto, String decision) {}

    public Consensus evaluate(List<Integer> votes) {
        if (votes == null || votes.isEmpty()) throw new IllegalArgumentException("At least one vote required");
        int sum = 0;
        boolean veto = false;
        for (int v : votes) {
            if (v < 1 || v > 4) throw new IllegalArgumentException("Vote scale is 1..4");
            if (v == 1) veto = true;
            sum += v;
        }
        double avg = Math.round(((double) sum / votes.size()) * 100.0) / 100.0;
        String decision = veto ? "DO_NOT_HIRE" : avg >= 3.0 ? "EXTEND_OFFER" : "HOLD_SECOND_ROUND";
        return new Consensus(avg, veto, decision);
    }
}
