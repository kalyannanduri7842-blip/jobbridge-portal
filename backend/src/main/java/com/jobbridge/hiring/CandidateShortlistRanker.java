package com.jobbridge.hiring;

public final class CandidateShortlistRanker {
    public double scoreCandidate(double skillMatchPct, double assessmentPct, int noticeDays) {
        if (skillMatchPct < 0 || skillMatchPct > 100 || assessmentPct < 0 || assessmentPct > 100 || noticeDays < 0) {
            throw new IllegalArgumentException("Invalid candidate scoring inputs");
        }
        double noticeScore = Math.max(0.0, 100.0 - Math.min(90, noticeDays) * (100.0 / 90.0));
        return Math.round((skillMatchPct * 0.45 + assessmentPct * 0.40 + noticeScore * 0.15) * 100.0) / 100.0;
    }
}
