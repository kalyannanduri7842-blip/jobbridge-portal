package com.jobbridge.hiring;

public final class ResumeMagicByteGuard {
    public String verifyResume(byte[] header, long sizeBytes) {
        if (header == null || sizeBytes <= 0) return "INVALID";
        if (sizeBytes > 4L * 1024L * 1024L) return "TOO_LARGE";
        if (header.length >= 4 && header[0] == '%' && header[1] == 'P' && header[2] == 'D' && header[3] == 'F') return "PDF";
        if (header.length >= 2 && header[0] == 'P' && header[1] == 'K') return "DOCX";
        return "UNSUPPORTED_FORMAT";
    }
}
