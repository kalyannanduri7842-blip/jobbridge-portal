package com.jobbridge.hiring;

public final class OfferTokenCodec {
    public boolean isValidTokenStructure(String token, String currentIsoDate) {
        if (token == null || currentIsoDate == null) return false;
        String[] parts = token.trim().split("\\|");
        if (parts.length != 4 || !"JBO1".equals(parts[0])) return false;
        if (!parts[1].matches("^APP-\\d{4,10}$") || !parts[2].matches("^\\d{4}-\\d{2}-\\d{2}$") || !parts[3].matches("^[a-f0-9]{16}$")) {
            return false;
        }
        return parts[2].compareTo(currentIsoDate) >= 0;
    }
}
