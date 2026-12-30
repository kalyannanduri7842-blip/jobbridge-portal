export function verifyResumeUpload(header: readonly number[], sizeBytes: number): 'PDF' | 'DOCX' | 'TOO_LARGE' | 'UNSUPPORTED_FORMAT' | 'INVALID' {
  if (sizeBytes <= 0) return 'INVALID';
  if (sizeBytes > 4 * 1024 * 1024) return 'TOO_LARGE';
  if (header.length >= 4 && header[0] === 0x25 && header[1] === 0x50 && header[2] === 0x44 && header[3] === 0x46) return 'PDF';
  if (header.length >= 2 && header[0] === 0x50 && header[1] === 0x4b) return 'DOCX';
  return 'UNSUPPORTED_FORMAT';
}
