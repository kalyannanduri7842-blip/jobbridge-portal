import { describe, expect, it } from 'vitest';
import { assessGithubRepoChk } from '../../services/sprint100/github-repo-chk';

describe('assessGithubRepoChk', () => {
  it('verifies github_repo_chk compliance inside [2, 100] repos', () => {
    const ok = assessGithubRepoChk({ entityId: 'matching-01', measured: 51.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessGithubRepoChk({ entityId: 'matching-02', measured: 130.4 }).compliant).toBe(false);
  });
});
