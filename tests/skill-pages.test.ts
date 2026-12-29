import { existsSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { CATALOGUE_LINES, skillDescription } from '../src/data/catalogue';
import { GROUPS } from '../src/data/groups';
import { SKILL_PAGES } from '../src/data/skill-pages';
import { NEXT_STEP, RPAC, phasesOf } from '../src/data/workflow';
import { needsOf, usedBy } from '../src/lib/relations';
import { GITHUB_BLOB, readRequires, readToolkit } from '../src/lib/toolkit';
import { INSTALL_COMMAND } from '../src/data/site';
import { agentWords, baseFrom, casts, escape, escapeAttr, metaDescription, read, sectionOf, stageBox } from './helpers';

// per AGENTS.md the page checks only run when a build is present
const d = existsSync('dist/index.html') ? describe : describe.skip;

describe('workflow phases', () => {
  test('harden-artifact belongs to Refine and Plan, every other workflow skill to one phase', () => {
    expect(phasesOf('harden-artifact')).toEqual(['refine', 'plan']);
    for (const name of new Set(RPAC.flatMap((p) => p.skills))) {
      if (name !== 'harden-artifact') expect(phasesOf(name), name).toHaveLength(1);
    }
    expect(phasesOf('grill-me')).toEqual([]);
  });
});

// vitest runs a skipped describe's body while collecting, so every read stays inside a test
d('skill pages', () => {
  const pagePath = (name: string) => `dist/skills/${name}/index.html`;
  const hrefs = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  // the name link of each row, without the skill links a row's line may hold
  const rowHrefs = (html: string) =>
    [...html.matchAll(/<a class="text-blue no-underline hover:underline"(?: target="_blank" rel="noopener")? href="([^"]+)">/g)].map((m) => m[1]);

  /** the hand-written text of a skill page, up to the demo or the links that follow it */
  const skillText = (html: string) => {
    const at = html.indexOf('<div class="skill-text');
    if (at < 0) return undefined;
    const rest = html.slice(html.indexOf('>', at) + 1);
    const ends = [rest.indexOf('data-cast='), rest.indexOf('Read the SKILL.md')].filter((i) => i > -1);
    return rest.slice(0, Math.min(...ends));
  };

  /** runs the check on every toolkit skill's page, with what the checkout says about that skill */
  const eachSkill = (
    check: (page: { name: string; description: string; html: string; base: string; skillUrl: (n: string) => string }) => void,
  ) => {
    const { skills } = readToolkit();
    expect(skills.length).toBeGreaterThan(0);
    const base = baseFrom();
    const skillUrl = (n: string) => `${base}/skills/${n}/`;
    for (const { name, description } of skills) {
      expect(existsSync(pagePath(name)), name).toBe(true);
      check({ name, description, html: read(pagePath(name)), base, skillUrl });
    }
  };

  test('every toolkit skill has a page, and /skills/ is still the catalogue', () => {
    eachSkill(() => {});
    expect(read('dist/skills/index.html')).toContain('>Every skill, on one page</h2>');
  });

  test('the name is the only h1', () => {
    eachSkill(({ name, html }) => {
      const headings = [...html.matchAll(/<h1[^>]*>([^<]*)<\/h1>/g)].map((m) => m[1]);
      expect(headings, name).toEqual([name]);
    });
  });

  test('carries its title, description, canonical and og:url', () => {
    eachSkill(({ name, description, html, skillUrl }) => {
      const url = `https://eai-org.github.io${skillUrl(name)}`;
      expect(html, name).toContain(`<title>${name} · agent-toolkit</title>`);
      expect(html, name).toContain(
        `<meta name="description" content="${escapeAttr(skillDescription(name, description))}">`,
      );
      expect(html, name).toContain(`<link rel="canonical" href="${url}">`);
      expect(html, name).toContain(`<meta property="og:url" content="${url}">`);
    });
  });

  test('the description is one full sentence that starts with the name and names no agent', () => {
    const warnings: string[] = [];
    eachSkill(({ name, html }) => {
      const desc = metaDescription(html)!;
      expect(desc.startsWith(`${name} `), name).toBe(true);
      expect(desc, name).toContain('agent-toolkit');
      expect(desc, name).toMatch(/\.$/);
      for (const agent of agentWords.filter((a) => desc.includes(a))) {
        // a skill with no catalogue line is described with toolkit text, which only warns
        if (CATALOGUE_LINES[name]) expect.fail(`${name} description names ${agent}`);
        else warnings.push(`${name}: ${agent}`);
      }
    });
    if (warnings.length) console.warn(`skill descriptions from the toolkit that name an agent:\n${warnings.join('\n')}`);
  });

  test('has its own preview picture', () => {
    eachSkill(({ name, html, base }) => {
      expect(html, name).toContain(`<meta property="og:image" content="https://eai-org.github.io${base}/og/${name}.png">`);
      expect(existsSync(`dist/og/${name}.png`), name).toBe(true);
    });
  });

  test('links its SKILL.md on GitHub', () => {
    eachSkill(({ name, html }) => {
      expect(html, name).toContain(`href="${GITHUB_BLOB}/skills/${name}/SKILL.md"`);
      expect(html.match(/Read the SKILL\.md/g) ?? [], name).toHaveLength(1);
    });
  });

  test('the whole toolkit install comes first, then the command for the skill and everything it needs', () => {
    const { skills } = readToolkit();
    const known = new Set(skills.map((s) => s.name));
    const requires = readRequires();
    eachSkill(({ name, html, base }) => {
      const whole = sectionOf(html, 'Install the whole toolkit (recommended)');
      const only = sectionOf(html, 'Install only this skill');
      expect(whole, name).toBeDefined();
      expect(only, name).toBeDefined();
      expect(html.indexOf('>Install the whole toolkit'), name).toBeLessThan(html.indexOf('>Install only this skill'));
      expect(whole!.match(/<code[^>]*>([^<]*)<\/code>/)?.[1], name).toBe(escape(INSTALL_COMMAND));
      expect(whole, name).toContain(`href="${base}/getting-started/#other-ways"`);
      const command = ['npx skills add eai-org/agent-toolkit --skill', name, ...needsOf(name, requires.skills, known)].join(' ');
      expect(only!.match(/<code[^>]*>([^<]*)<\/code>/)?.[1], name).toBe(command);
      expect(only, name).not.toContain('# install');
    });
  });

  test('Needs is there exactly when the skill needs others, each linking its page', () => {
    const { skills } = readToolkit();
    const known = new Set(skills.map((s) => s.name));
    const requires = readRequires();
    eachSkill(({ name, html, skillUrl }) => {
      const needs = needsOf(name, requires.skills, known);
      const section = sectionOf(html, 'Needs');
      if (!needs.length) return expect(section, name).toBeUndefined();
      expect(rowHrefs(section!), name).toEqual(needs.map(skillUrl));
    });
  });

  test('Used by is there exactly when something needs the skill, skills first, then rules', () => {
    const { skills, rules } = readToolkit();
    const skillSet = new Set(skills.map((s) => s.name));
    const ruleSet = new Set(rules.map((r) => r.name));
    const requires = readRequires();
    const unplaced = new Set<string>();
    eachSkill(({ name, html, base, skillUrl }) => {
      const users = usedBy(name, requires);
      const expected = [
        ...users.skills.filter((n) => skillSet.has(n)).map(skillUrl),
        ...users.rules.filter((n) => ruleSet.has(n)).map((rule) => {
          const group = GROUPS.find((g) => g.rules.includes(rule));
          if (group) return `${base}/${group.slug}/#${rule}`;
          unplaced.add(rule);
          return `${GITHUB_BLOB}/rules/${rule}.md`;
        }),
      ];
      const section = sectionOf(html, 'Used by');
      if (!expected.length) return expect(section, name).toBeUndefined();
      expect(rowHrefs(section!), name).toEqual(expected);
    });
    if (unplaced.size) {
      console.warn(`rules under "Used by" that sit on no category page: ${[...unplaced].join(', ')}`);
    }
  });

  test('links its category and the other skills of it, exactly when it has a category', () => {
    eachSkill(({ name, html, base, skillUrl }) => {
      const group = GROUPS.find((g) => g.skills.includes(name));
      if (!group) {
        expect(html, name).not.toContain('class="kicker');
        expect(html, name).not.toContain('>More in ');
        return;
      }
      expect(html, name).toMatch(new RegExp(`<a href="${base}/${group.slug}/" class="kicker[^"]*">${escape(group.kicker)}</a>`));
      const more = sectionOf(html, `More in ${escape(group.kicker)}`);
      expect(more, name).toBeDefined();
      expect(hrefs(more!), name).toEqual(group.skills.filter((n) => n !== name).map(skillUrl));
    });
  });

  test('plays exactly the cast its page data names, or none', () => {
    eachSkill(({ name, html }) => {
      const demo = SKILL_PAGES[name]?.demo;
      expect(casts(html), name).toEqual(demo ? [`${demo.cast}.cast`] : []);
    });
  });

  test('shows its extra links', () => {
    eachSkill(({ name, html, base }) => {
      for (const link of SKILL_PAGES[name]?.links ?? []) {
        expect(html, `${name}: ${link.label}`).toContain(`href="${link.internal ? base : ''}${link.href}"`);
        expect(html, `${name}: ${link.label}`).toContain(link.label);
      }
    });
  });

  test('holds its hand-written text exactly when it has one', () => {
    eachSkill(({ name, html }) => {
      const written = existsSync(`src/components/skills/${name}.astro`);
      expect(html.includes('<div class="skill-text'), name).toBe(written);
    });
  });

  test('no text opens with the first five words of its catalogue line', () => {
    const opening = (text: string) =>
      text.replace(/<[^>]*>/g, ' ').replace(/&#39;/g, "'").toLowerCase()
        .replace(/[^a-z0-9'\s-]/g, ' ').trim().split(/\s+/).slice(0, 5).join(' ');
    let checked = 0;
    eachSkill(({ name, html }) => {
      const line = CATALOGUE_LINES[name]?.line;
      const text = skillText(html);
      if (!line || text === undefined) return;
      expect(opening(text), name).not.toBe(opening(line));
      checked++;
    });
    expect(checked).toBeGreaterThan(0);
  });

  test('the pages with a diagram hold it in their text, as plain markup', () => {
    const DIAGRAMS = ['fresh-eyes-review', 'self-review', 'harden-artifact', 'ensure-self-contained-doc', 'execute-plan-tasks'];
    for (const name of DIAGRAMS) {
      expect(existsSync(pagePath(name)), name).toBe(true);
      const text = skillText(read(pagePath(name)));
      expect(text, name).toBeDefined();
      expect((text!.match(/<div class="stage /g) ?? []).length, name).toBeGreaterThan(1);
      expect(text, name).not.toMatch(/<(script|img|canvas|iframe|object)\b/);
    }
  });

  test('shows the flow strip exactly on the workflow skills, with every phase of the skill marked', () => {
    eachSkill(({ name, html }) => {
      const phases = phasesOf(name);
      const boxes = [...html.matchAll(/<div class="stage [^"]*"( aria-current="step")?><a href="[^"]*\/task-workflow\/#([a-z]+)"/g)];
      if (!phases.length) {
        expect(boxes, name).toEqual([]);
        expect(html, name).not.toContain('Where it fits in the task workflow');
        return;
      }
      expect(html, name).toContain('>Where it fits in the task workflow</h2>');
      expect(boxes.map((m) => m[2]), name).toEqual(RPAC.map((p) => p.phase));
      expect(boxes.filter((m) => m[1]).map((m) => m[2]), name).toEqual(phases);
      expect(html.match(/aria-current="step"/g), name).toHaveLength(phases.length);
    });
  });

  test('the Refine box of the strip names harden-artifact as the optional check', () => {
    const box = stageBox(read(pagePath('fetch-ticket')), 'refine');
    expect(box).toBeDefined();
    expect(box).toContain('Optional:');
    expect(box).toContain(`href="${baseFrom()}/skills/harden-artifact/"`);
    expect(box).toContain('checks it with fresh eyes');
  });

  test('ends on a Next step link exactly when the workflow goes on', () => {
    eachSkill(({ name, html, skillUrl }) => {
      const next = NEXT_STEP[name];
      const at = html.indexOf('Next step:');
      if (!next) return expect(at, name).toBe(-1);
      expect(at, name).toBeGreaterThan(-1);
      const rest = html.slice(at, html.indexOf('</section>', at));
      expect(hrefs(rest), name).toEqual([skillUrl(next)]);
      expect(html.indexOf('</section>', at), name).toBe(html.lastIndexOf('</section>'));
    });
  });
});
