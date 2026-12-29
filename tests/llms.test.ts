import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { CATALOGUE_DESCRIPTION, CATALOGUE_LINES, CATALOGUE_TITLE, catalogueLine } from '../src/data/catalogue';
import { DOCS } from '../src/data/docs';
import { FAQ } from '../src/data/faq';
import { GROUPS } from '../src/data/groups';
import { readToolkit } from '../src/lib/toolkit';

const GITHUB = 'https://github.com/eai-org/agent-toolkit/blob/main';

// vitest runs a skipped describe's body while collecting, so every read stays inside a test
const d = existsSync('dist/llms.txt') ? describe : describe.skip;
const llms = () => readFileSync('dist/llms.txt', 'utf8');

d('llms.txt', () => {
  test('lists every skill: its page with its line, then its SKILL.md with the toolkit description', () => {
    const { skills } = readToolkit();
    expect(skills.length).toBeGreaterThan(0);
    const root = llms().match(/\]\((\S+\/)about\/\)/)![1];
    for (const { name, description } of skills) {
      const code = CATALOGUE_LINES[name]?.code;
      expect(llms(), name).toContain(
        `- [${name}](${root}skills/${name}/): ${catalogueLine(name, description)}${code ? ` \`${code}\`` : ''}\n` +
          `  - [SKILL.md](${GITHUB}/skills/${name}/SKILL.md): ${description}\n`,
      );
    }
  });

  test('answers the FAQ', () => {
    const faq = llms().slice(llms().indexOf('## FAQ'));
    expect(llms().indexOf('## FAQ')).toBeGreaterThan(llms().indexOf('## Install'));
    for (const { q, a } of FAQ) expect(faq, q).toContain(`### ${q}\n\n${a}`);
  });

  test('lists every rule, plus the mothertongue snippet', () => {
    const { rules } = readToolkit();
    expect(rules.length).toBeGreaterThan(0);
    for (const { name } of rules) {
      expect(llms(), name).toContain(`- [${name}](${GITHUB}/rules/${name}.md)`);
    }
    expect(llms()).toContain(`${GITHUB}/docs/use-my-mothertongue-rule.md`);
  });

  test('leaves no relative link behind', () => {
    expect(llms()).not.toMatch(/\]\(\.\.?\//);
  });

  test('has the index sections, the install command and every page', () => {
    for (const h of ['## Skills', '## Rules', '## Install', '## Pages']) expect(llms()).toContain(h);
    expect(llms()).toContain(
      'git clone https://github.com/eai-org/agent-toolkit.git && cd agent-toolkit && ./install.sh',
    );
    const pages = llms().slice(llms().indexOf('## Pages'));
    for (const slug of [...GROUPS.map((g) => g.slug), 'faq', 'about']) expect(pages, slug).toContain(`/${slug}/)`);
    expect(pages.indexOf('- [FAQ](')).toBeLessThan(pages.indexOf('- [About us]('));
    const root = llms().match(/\]\((\S+\/)about\/\)/)![1];
    expect(llms(), 'homepage').toContain(`](${root}):`);
  });

  test('lists the catalogue page before the About entry, after the groups', () => {
    const pages = llms().slice(llms().indexOf('## Pages'));
    const root = llms().match(/\]\((\S+\/)about\/\)/)![1];
    const entry = `- [${CATALOGUE_TITLE}](${root}skills/): ${CATALOGUE_DESCRIPTION}`;
    const at = pages.indexOf(entry);
    expect(at).toBeGreaterThan(-1);
    expect(at).toBeGreaterThan(pages.indexOf(`/${GROUPS.at(-1)!.slug}/)`));
    expect(at).toBeLessThan(pages.indexOf('- [About us]('));
  });

  test('lists every docs page with its title, URL and description', () => {
    const pages = llms().slice(llms().indexOf('## Pages'));
    const root = llms().match(/\]\((\S+\/)about\/\)/)![1];
    for (const { path, title, description } of Object.values(DOCS)) {
      expect(pages, path).toContain(`- [${title}](${root}${path}): ${description}\n`);
    }
  });
});
