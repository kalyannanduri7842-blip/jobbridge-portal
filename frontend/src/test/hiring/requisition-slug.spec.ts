import { describe, expect, it } from 'vitest';
import { buildRequisitionSlug } from '../../services/hiring/requisition-slug';

describe('buildRequisitionSlug', () => {
  it('generates clean lowercase alphanumeric slugs suffixed by jobId', () => {
    expect(buildRequisitionSlug(408, 'Senior Java & React Engineer (Remote)')).toBe('senior-java-react-engineer-remote-408');
  });
});
