package com.jobbridge.hiring;

public final class ExperienceBandClassifier {
    public String classify(double candidateYears, double minYears, double maxYears) {
        if (candidateYears < 0 || minYears < 0 || maxYears < minYears) {
            throw new IllegalArgumentException("Invalid experience range");
        }
        if (candidateYears < minYears) return "UNDER_QUALIFIED";
        if (candidateYears <= maxYears) return "STRONG_FIT";
        return "OVER_QUALIFIED";
    }
}
