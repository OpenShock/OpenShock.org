import { describe, expect, it } from 'vitest';
import { splitAround } from './rich.js';

describe('splitAround', () => {
  it('splits a message around its placeholder', () => {
    expect(splitAround((x) => `The ${x} experience.`)).toEqual(['The ', ' experience.']);
  });

  it('handles a placeholder at either end', () => {
    expect(splitAround((x) => `${x} first`)).toEqual(['', ' first']);
    expect(splitAround((x) => `last ${x}`)).toEqual(['last ', '']);
  });
});
