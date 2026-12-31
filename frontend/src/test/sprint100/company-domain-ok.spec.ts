import { describe, expect, it } from 'vitest';
import { classifyCompanyDomainOk } from '../../services/sprint100/company-domain-ok';

describe('classifyCompanyDomainOk', () => {
  it('flags healthy vs breach states for company_domain_ok', () => {
    expect(classifyCompanyDomainOk('rec-1', 1.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyCompanyDomainOk('rec-2', 4.0).severity).toBe('BREACH');
  });
});
