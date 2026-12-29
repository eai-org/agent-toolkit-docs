import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { parse } from 'yaml';
import { GROUPS, countLabel } from '../src/data/groups';
import { PRINCIPLES } from '../src/data/principles';
import { SKILL_PAGES } from '../src/data/skill-pages';
import { NEXT_STEP, RPAC, WORKFLOW_SECTIONS } from '../src/data/workflow';
import { readToolkit, toolkitDir, toolkitExpected } from '../src/lib/toolkit';

// skips only when TOOLKIT_DIR is unset and the default checkout is absent
const withToolkit = toolkitExpected();
const toolkitDescribe = withToolkit ? describe : describe.skip;
const builtDescribe = existsSync('dist/index.html') && withToolkit ? describe : describe.skip;

const toolkitExists = () =>
  expect(existsSync(toolkitDir), `toolkit not found at ${toolkitDir} (set TOOLKIT_DIR)`).toBe(true);

// vitest runs a skipped describe's body while collecting, so every read stays inside a test
const toolkitSkills = () => readToolkit().skills.map((s) => s.name);
const toolkitRules = () => readToolkit().rules.map((r) => r.name);

describe('count label', () => {
  const names = (n: number) => Array.from({ length: n }, (_, i) => `n${i}`);

  test.each([
    [1, 0, '1 skill'],
    [11, 0, '11 skills'],
    [3, 4, '3 skills + 4 rules'],
    [11, 1, '11 skills + 1 rule'],
  ])('%i skills and %i rules read "%s"', (s, r, label) => {
    expect(countLabel(names(s), names(r))).toBe(label);
  });
});

describe('workflow sections', () => {
  test('every phase of the main path has a section that lists its skills in the same order', () => {
    for (const { phase, skills } of RPAC) {
      const section = WORKFLOW_SECTIONS.find((s) => s.id === phase);
      expect(section, phase).toBeDefined();
      expect(section!.skills.filter((n) => skills.includes(n)), phase).toEqual(skills);
    }
  });

  test('the sections list the task workflow group, plus skills that another group lists', () => {
    const group = GROUPS.find((g) => g.slug === 'task-workflow')!;
    const elsewhere = new Set(GROUPS.filter((g) => g !== group).flatMap((g) => g.skills));
    const listed = [...new Set(WORKFLOW_SECTIONS.flatMap((s) => s.skills))];
    expect(listed.filter((n) => !elsewhere.has(n)).sort()).toEqual([...group.skills].sort());
  });
});

toolkitDescribe('group arrays against the toolkit', () => {
  test('the toolkit checkout exists', toolkitExists);

  test('every listed skill and rule exists in the toolkit', () => {
    expect(toolkitSkills().length).toBeGreaterThan(0);
    expect(toolkitRules().length).toBeGreaterThan(0);
    const missing: string[] = [];
    for (const g of GROUPS) {
      for (const n of g.skills) {
        if (!existsSync(join(toolkitDir, 'skills', n, 'SKILL.md'))) missing.push(`${g.slug}: ${n}`);
      }
      for (const n of g.rules) {
        if (!existsSync(join(toolkitDir, 'rules', `${n}.md`))) missing.push(`${g.slug}: ${n}`);
      }
    }
    expect(missing).toEqual([]);
  });

  test('no name is listed twice', () => {
    const seen = new Set<string>();
    const duplicates: string[] = [];
    for (const g of GROUPS) {
      for (const n of [...g.skills, ...g.rules]) {
        if (seen.has(n)) duplicates.push(`${g.slug}: ${n}`);
        seen.add(n);
      }
    }
    expect(duplicates).toEqual([]);
  });

  test('reports toolkit skills and rules that sit on no page', () => {
    const placedSkills = new Set(GROUPS.flatMap((g) => g.skills));
    const placedRules = new Set(GROUPS.flatMap((g) => g.rules));
    const skills = toolkitSkills().filter((n) => !placedSkills.has(n));
    const rules = toolkitRules().filter((n) => !placedRules.has(n));
    if (skills.length) console.warn(`toolkit skills on no category page: ${skills.join(', ')}`);
    if (rules.length) console.warn(`toolkit rules on no category page: ${rules.join(', ')}`);
  });
});

toolkitDescribe('workflow and skill page data against the toolkit', () => {
  const textNames = () =>
    readdirSync('src/components/skills').filter((f) => f.endsWith('.astro')).map((f) => f.replace(/\.astro$/, ''));

  test('every workflow skill exists in the toolkit', () => {
    const known = new Set(toolkitSkills());
    const named = [
      ...RPAC.flatMap((p) => p.skills),
      ...WORKFLOW_SECTIONS.flatMap((s) => s.skills),
      ...Object.keys(NEXT_STEP),
      ...Object.values(NEXT_STEP),
    ];
    expect(named.filter((n) => !known.has(n))).toEqual([]);
  });

  test('every skill a principle names exists in the toolkit', () => {
    const known = new Set(toolkitSkills());
    expect(PRINCIPLES.flatMap((p) => p.skills).filter((n) => !known.has(n))).toEqual([]);
  });

  test('every page text and every page data entry belongs to a toolkit skill', () => {
    const known = new Set(toolkitSkills());
    expect(textNames().filter((n) => !known.has(n))).toEqual([]);
    expect(Object.keys(SKILL_PAGES).filter((n) => !known.has(n))).toEqual([]);
  });

  test('every skill page demo has a spec of the same size', () => {
    for (const [name, { demo }] of Object.entries(SKILL_PAGES)) {
      if (!demo) continue;
      const spec = join('demos/specs', `${demo.cast}.yaml`);
      expect(existsSync(spec), `${name}: ${spec}`).toBe(true);
      const { cols, rows } = parse(readFileSync(spec, 'utf8'));
      expect({ cols: demo.cols, rows: demo.rows }, name).toEqual({ cols, rows });
    }
  });

  test('reports toolkit skills with no page text', () => {
    const written = new Set(textNames());
    const missing = toolkitSkills().filter((n) => !written.has(n));
    if (missing.length) console.warn(`toolkit skills with no page text: ${missing.join(', ')}`);
  });
});

const htmlFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [],
  );

builtDescribe('toolkit links in the built pages', () => {
  test('the toolkit checkout exists', toolkitExists);

  test('every toolkit blob/main href resolves in the checkout', () => {
    const re = /href="https:\/\/github\.com\/eai-org\/agent-toolkit\/blob\/main\/([^"#?]+)/g;
    let found = 0;
    const broken: string[] = [];
    for (const file of htmlFiles('dist')) {
      for (const m of readFileSync(file, 'utf8').matchAll(re)) {
        found++;
        if (!existsSync(join(toolkitDir, m[1]))) broken.push(`${file}: ${m[1]}`);
      }
    }
    expect(found).toBeGreaterThan(0);
    expect(broken).toEqual([]);
  });
});
