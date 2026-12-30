package com.jobbridge.hiring;

public final class ProfileCompletenessCalculator {
    public int computePct(boolean hasHeadline, boolean hasBio, boolean hasSkills, boolean hasExperience, boolean hasResume) {
        int pct = 0;
        if (hasHeadline) pct += 15;
        if (hasBio) pct += 15;
        if (hasSkills) pct += 25;
        if (hasExperience) pct += 20;
        if (hasResume) pct += 25;
        return pct;
    }
}
