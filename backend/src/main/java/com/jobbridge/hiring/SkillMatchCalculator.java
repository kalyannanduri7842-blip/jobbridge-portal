package com.jobbridge.hiring;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

public final class SkillMatchCalculator {
    public record MatchBreakdown(int matchedCount, int requiredCount, int matchPct, List<String> missingSkills) {}

    public MatchBreakdown evaluate(List<String> requiredSkills, List<String> candidateSkills) {
        if (requiredSkills == null || requiredSkills.isEmpty()) {
            return new MatchBreakdown(0, 0, 100, List.of());
        }
        Set<String> have = new HashSet<>();
        if (candidateSkills != null) {
            for (String s : candidateSkills) {
                if (s != null && !s.isBlank()) have.add(s.trim().toLowerCase());
            }
        }
        int matched = 0;
        var missing = new java.util.ArrayList<String>();
        for (String req : requiredSkills) {
            String key = req == null ? "" : req.trim().toLowerCase();
            if (!key.isEmpty() && have.contains(key)) matched++;
            else if (!key.isEmpty()) missing.add(req.trim());
        }
        int pct = (int) Math.round(((double) matched / requiredSkills.size()) * 100.0);
        return new MatchBreakdown(matched, requiredSkills.size(), pct, List.copyOf(missing));
    }
}
