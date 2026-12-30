import { describe, expect, it } from 'vitest';
import { verifyResumeUpload } from '../../services/hiring/resume-magic-guard';

describe('verifyResumeUpload', () => {
  it('verifies PDF and DOCX magic headers under 4MB ceiling', () => {
    expect(verifyResumeUpload([0x25, 0x50, 0x44, 0x46], 300000)).toBe('PDF');
    expect(verifyResumeUpload([0x50, 0x4b, 0x03, 0x04], 300000)).toBe('DOCX');
    expect(verifyResumeUpload([0x25, 0x50, 0x44, 0x46], 6 * 1024 * 1024)).toBe('TOO_LARGE');
  });
});
