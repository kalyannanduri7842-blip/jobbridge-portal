package com.jobbridge.hiring;

public final class BlindReviewMasker {
    public String redactResumeSummary(String summaryText) {
        if (summaryText == null) return "";
        String noEmail = summaryText.replaceAll("[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}", "[REDACTED_EMAIL]");
        return noEmail.replaceAll("\\+?\\d[\\d\\s-]{7,}\\d", "[REDACTED_PHONE]");
    }
}
