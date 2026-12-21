import { describe, expect, test } from 'vitest';
import { linkSkillNames } from '../src/lib/link-names';

describe('linkSkillNames', () => {
  const names = ['self-improve', 'fetch-ticket', 'refine-ticket', 'review-ticket', 'handover'];
  const link = (name: string, slash = false) => ({ name, slash });

  test('a line with no name stays one text part', () => {
    expect(linkSkillNames('writes a doc', names)).toEqual(['writes a doc']);
  });

  test('finds a bare name and one with a leading slash', () => {
    expect(linkSkillNames('run fetch-ticket, then /refine-ticket picks it up', names)).toEqual([
      'run ',
      link('fetch-ticket'),
      ', then ',
      link('refine-ticket', true),
      ' picks it up',
    ]);
  });

  test('finds a name at the start and at the end', () => {
    expect(linkSkillNames('handover', names)).toEqual([link('handover')]);
    expect(linkSkillNames('/handover.', names)).toEqual([link('handover', true), '.']);
  });

  test('a name inside a longer name is not found', () => {
    const line = 'self-improve-on-correction offers it';
    expect(linkSkillNames(line, names)).toEqual([line]);
    expect(linkSkillNames('pre-fetch-ticket', names)).toEqual(['pre-fetch-ticket']);
    expect(linkSkillNames('handovers', names)).toEqual(['handovers']);
  });

  test('the longer of two names wins', () => {
    expect(linkSkillNames('self-improve-more', [...names, 'self-improve-more'])).toEqual([
      link('self-improve-more'),
    ]);
  });

  test('nothing matches inside a file name or a path', () => {
    expect(linkSkillNames('saved in PR-REVIEW.md', names)).toEqual(['saved in PR-REVIEW.md']);
    expect(linkSkillNames('the pr-review.md file', [...names, 'review'])).toEqual(['the pr-review.md file']);
    expect(linkSkillNames('skills/fetch-ticket/SKILL.md', names)).toEqual(['skills/fetch-ticket/SKILL.md']);
    expect(linkSkillNames('fetch-ticket/SKILL.md', names)).toEqual(['fetch-ticket/SKILL.md']);
    expect(linkSkillNames('see fetch-ticket.md', names)).toEqual(['see fetch-ticket.md']);
  });

  test('a full stop after a name still ends the sentence', () => {
    expect(linkSkillNames('run fetch-ticket. Then', names)).toEqual(['run ', link('fetch-ticket'), '. Then']);
  });

  test('without names the text comes back whole', () => {
    expect(linkSkillNames('fetch-ticket', [])).toEqual(['fetch-ticket']);
  });
});
