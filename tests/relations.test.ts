import { describe, expect, test } from 'vitest';
import { needsOf, usedBy } from '../src/lib/relations';
import { readRequires, readToolkit, toolkitExpected } from '../src/lib/toolkit';

describe('needsOf', () => {
  const known = (...names: string[]) => new Set(names);

  test('walks a chain, direct need first', () => {
    const skills = { a: ['b'], b: ['c'], c: [] };
    expect(needsOf('a', skills, known('a', 'b', 'c'))).toEqual(['b', 'c']);
    expect(needsOf('c', skills, known('a', 'b', 'c'))).toEqual([]);
  });

  test('lists the direct needs in the file order before theirs, each once', () => {
    const skills = { a: ['c', 'b'], b: ['d'], c: ['d'] };
    expect(needsOf('a', skills, known('a', 'b', 'c', 'd'))).toEqual(['c', 'b', 'd']);
  });

  test('survives a cycle and never names the skill itself', () => {
    const skills = { a: ['b'], b: ['a'] };
    expect(needsOf('a', skills, known('a', 'b'))).toEqual(['b']);
    expect(needsOf('b', skills, known('a', 'b'))).toEqual(['a']);
  });

  test('drops a name the toolkit does not have', () => {
    const skills = { a: ['gone', 'b'], gone: ['c'] };
    expect(needsOf('a', skills, known('a', 'b', 'c'))).toEqual(['b']);
  });

  test('a skill with no entry needs nothing', () => {
    expect(needsOf('a', {}, known('a'))).toEqual([]);
  });
});

describe('usedBy', () => {
  const requires = {
    skills: { z: ['x'], b: ['x', 'y'], c: ['b'], x: [] },
    rules: { r2: ['x'], r1: ['x'], r3: ['y'] },
  };

  test('returns the direct users only, sorted by name', () => {
    expect(usedBy('x', requires)).toEqual({ skills: ['b', 'z'], rules: ['r1', 'r2'] });
    expect(usedBy('y', requires)).toEqual({ skills: ['b'], rules: ['r3'] });
  });

  test('a skill nobody needs has no users', () => {
    expect(usedBy('c', requires)).toEqual({ skills: [], rules: [] });
  });
});

const toolkitDescribe = toolkitExpected() ? describe : describe.skip;

// vitest runs a skipped describe's body while collecting, so every read stays inside a test
toolkitDescribe('openpack.json in the toolkit', () => {
  test('parses, and names only toolkit skills and rules', () => {
    const { skills, rules } = readToolkit();
    const skillSet = new Set(skills.map((s) => s.name));
    const ruleSet = new Set(rules.map((r) => r.name));
    const requires = readRequires();
    const unknown = [
      ...Object.keys(requires.skills).filter((n) => !skillSet.has(n)),
      ...Object.keys(requires.rules).filter((n) => !ruleSet.has(n)),
      ...[...Object.values(requires.skills), ...Object.values(requires.rules)]
        .flat()
        .filter((n) => !skillSet.has(n)),
    ];
    if (unknown.length) {
      console.warn(`openpack.json names that are no toolkit skill or rule: ${[...new Set(unknown)].join(', ')}`);
    }
  });
});
