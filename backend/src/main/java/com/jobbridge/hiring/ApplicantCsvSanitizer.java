package com.jobbridge.hiring;

public final class ApplicantCsvSanitizer {
    public String safeCell(String text) {
        if (text == null) return "\"\"";
        String s = text;
        if (!s.isEmpty() && "=+-@\t\r".indexOf(s.charAt(0)) >= 0) s = "'" + s;
        return "\"" + s.replace("\"", "\"\"") + "\"";
    }
}
