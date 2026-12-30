package com.jobbridge.hiring;

public final class RequisitionSlugBuilder {
    public String buildSlug(long jobId, String rawTitle) {
        if (jobId <= 0 || rawTitle == null || rawTitle.isBlank()) {
            throw new IllegalArgumentException("jobId and title are required");
        }
        String cleaned = rawTitle.toLowerCase().replaceAll("[^a-z0-9]+", "-").replaceAll("^-+|-+$", "");
        if (cleaned.length() > 48) cleaned = cleaned.substring(0, 48).replaceAll("-+$", "");
        return cleaned + "-" + jobId;
    }
}
