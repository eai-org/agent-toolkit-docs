import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import {
  CATALOGUE_LINES,
  SNIPPET,
  fingerprint,
  sanitizeDescription,
  skillDescription,
} from '../src/data/catalogue';
import { readToolkit, toolkitDir, toolkitExpected } from '../src/lib/toolkit';

describe('sanitizer', () => {
  test.each([
    ['x—y', 'x, y'],
    ['a — b', 'a, b'],
    ['a–b', 'a, b'],
    ['don’t', "don't"],
    ['Do it. Invoke manually only.', 'Do it.'],
  ])('%s becomes %s', (input, expected) => {
    const out = sanitizeDescription(input);
    expect(out).toBe(expected);
    expect(out).not.toMatch(/[—–‘’]/);
    expect(out).not.toContain('Invoke manually');
  });
});

describe('line rules', () => {
  const lines = () => [
    ...Object.entries(CATALOGUE_LINES).map(([name, v]) => [name, v.line]),
    ['snippet', SNIPPET.line],
  ];

  test('every line is a lowercase fragment with no trailing period and no dash punctuation', () => {
    for (const [name, line] of lines()) {
      expect(line, name).toMatch(/^[a-z]/);
      expect(line, name).not.toMatch(/\.$/);
      expect(line, name).not.toMatch(/[—–‘’]/);
      expect(line, name).not.toContain(' - ');
    }
  });

  test('every meta follows the same rules', () => {
    for (const [name, { meta }] of Object.entries(CATALOGUE_LINES)) {
      if (meta === undefined) continue;
      expect(meta, name).toMatch(/^[a-z]/);
      expect(meta, name).not.toMatch(/\.$/);
      expect(meta, name).not.toMatch(/[—–‘’]/);
      expect(meta, name).not.toContain(' - ');
    }
  });
});

describe('skill description', () => {
  test('completes the sentence with the meta, else the line', () => {
    expect(skillDescription('fetch-ticket', 'x')).toBe(
      `fetch-ticket is an agent-toolkit skill that ${CATALOGUE_LINES['fetch-ticket'].meta ?? CATALOGUE_LINES['fetch-ticket'].line}.`,
    );
  });

  test.each([
    ['Make a project agent-ready — fast. Re-runnable.', 'zz is an agent-toolkit skill: make a project agent-ready, fast.'],
    ['QA tests for a PR. Invoke manually only.', 'zz is an agent-toolkit skill: QA tests for a PR.'],
    ['Run nx checks on e.g. affected projects', 'zz is an agent-toolkit skill: run nx checks on e.g. affected projects.'],
  ])('a skill with no entry gets the first sentence of %s', (description, expected) => {
    expect(skillDescription('zz', description)).toBe(expected);
  });
});

const toolkitDescribe = toolkitExpected() ? describe : describe.skip;

// vitest runs a skipped describe's body while collecting, so every read stays inside a test
toolkitDescribe('catalogue against the toolkit', () => {
  test('the toolkit checkout exists', () => {
    expect(existsSync(toolkitDir), `toolkit not found at ${toolkitDir} (set TOOLKIT_DIR)`).toBe(true);
  });

  test('every catalogue line belongs to a toolkit skill or rule', () => {
    const { skills, rules } = readToolkit();
    const known = new Set([...skills, ...rules].map((i) => i.name));
    expect(Object.keys(CATALOGUE_LINES).filter((n) => !known.has(n))).toEqual([]);
  });

  test('the mothertongue snippet doc exists', () => {
    expect(existsSync(join(toolkitDir, SNIPPET.path)), SNIPPET.path).toBe(true);
  });

  test('every skill entry makes a sentence of at most 160 characters', () => {
    for (const { name, description } of readToolkit().skills.filter((s) => CATALOGUE_LINES[s.name])) {
      expect(skillDescription(name, description).length, name).toBeLessThanOrEqual(160);
    }
  });

  test('reports lines written against an older description', () => {
    const { skills, rules } = readToolkit();
    const drifted = [...skills, ...rules]
      .filter((i) => CATALOGUE_LINES[i.name] && CATALOGUE_LINES[i.name].desc !== fingerprint(i.description))
      .map((i) => `${i.name} (${CATALOGUE_LINES[i.name].desc} now ${fingerprint(i.description)})`);
    if (drifted.length) {
      console.warn(`catalogue lines written against an older description: ${drifted.join(', ')}`);
    }
  });
});
