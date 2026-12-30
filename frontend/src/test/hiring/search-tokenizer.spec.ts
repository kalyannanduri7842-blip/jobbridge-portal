import { describe, expect, it } from 'vitest';
import { tokenizeJobSearchQuery } from '../../services/hiring/search-tokenizer';

describe('tokenizeJobSearchQuery', () => {
  it('removes stopwords and deduplicates technical skill keywords', () => {
    expect(tokenizeJobSearchQuery('Senior Java and C++ Engineer for Spring')).toEqual(['senior', 'java', 'c++', 'engineer', 'spring']);
  });
});
