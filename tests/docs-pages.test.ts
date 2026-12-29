import { existsSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { SNIPPET, catalogueLine } from '../src/data/catalogue';
import { DOCS } from '../src/data/docs';
import { FAQ } from '../src/data/faq';
import { PRINCIPLES } from '../src/data/principles';
import { GROUPS } from '../src/data/groups';
import { INSTALL_COMMAND, INSTALL_DOCS, PUBLISHER } from '../src/data/site';
import { GITHUB_BLOB, readToolkit } from '../src/lib/toolkit';
import { agentWords, baseFrom, casts, escape, escapeAttr, metaDescription, read, sectionOf } from './helpers';

// per AGENTS.md the page checks only run when a build is present
const d = existsSync('dist/index.html') ? describe : describe.skip;

type DocsPage = { path: string; title: string; description: string };

/** what every docs page carries, whatever its content */
const frame = (page: () => DocsPage) => {
  const doc = () => read(`dist/${page().path}index.html`);
  const url = () => `https://eai-org.github.io${baseFrom()}/${page().path}`;

  test('carries its title and meta description, and neither names an agent', () => {
    expect(doc()).toContain(`<title>${page().title} · agent-toolkit</title>`);
    expect(metaDescription(doc())).toBe(escapeAttr(page().description));
    for (const agent of agentWords) {
      expect(page().title, agent).not.toContain(agent);
      expect(page().description, agent).not.toContain(agent);
    }
  });

  test('canonical and og:url point at the page', () => {
    expect(doc()).toContain(`<link rel="canonical" href="${url()}">`);
    expect(doc()).toContain(`<meta property="og:url" content="${url()}">`);
  });

  test('the title is the only h1, and the top bar shows the back arrow', () => {
    const headings = [...doc().matchAll(/<h1[^>]*>([^<]*)<\/h1>/g)].map((m) => m[1]);
    expect(headings).toEqual([page().title]);
    expect(doc()).toContain('&larr; </span>agent-toolkit');
  });

  test('plays no demo', () => {
    expect(casts(doc())).toEqual([]);
  });
};

/** the h2 texts of the page's own content, in order */
const headings = (html: string) =>
  [...html.slice(html.indexOf('<main')).matchAll(/<h2[^>]*>([^<]*)<\/h2>/g)].map((m) => m[1]);

// vitest runs a skipped describe's body while collecting, so every read stays inside a test
d('/getting-started/ page', () => {
  const doc = () => read('dist/getting-started/index.html');

  frame(() => DOCS.gettingStarted);

  test('holds its seven sections in order', () => {
    expect(headings(doc())).toEqual([
      'What is agent-toolkit?',
      'Install with one command',
      'Check that it works',
      'Stay up to date',
      'Add the opt-in rules',
      'Other ways to install',
      'Where to go next',
    ]);
  });

  test('opens with the FAQ answer, then says what a skill and a rule are', () => {
    const section = sectionOf(doc(), 'What is agent-toolkit?')!;
    const answer = FAQ.find((x) => x.q === 'What is agent-toolkit?')!.a;
    const link = new RegExp(`<a [^>]*href="${baseFrom()}/about/"[^>]*>${PUBLISHER}</a>`);
    expect(section).toMatch(link);
    const ORDER = [escape(answer), '<b>A skill</b>', `href="${baseFrom()}/skills/refine-ticket/"`, '<b>A rule</b>'];
    let pos = -1;
    for (const s of ORDER) {
      const next = section.replace(link, PUBLISHER).indexOf(s);
      expect(next, s).toBeGreaterThan(pos);
      pos = next;
    }
  });

  test('shows the install command, the update switch and the rules script', () => {
    const install = sectionOf(doc(), 'Install with one command')!;
    expect(install.match(/<code[^>]*>([^<]*)<\/code>/)?.[1]).toBe(escape(INSTALL_COMMAND));
    expect(sectionOf(doc(), 'Check that it works')).toMatch(/<code[^>]*>\/<\/code>/);
    expect(sectionOf(doc(), 'Check that it works')).toMatch(/<code[^>]*>\$<\/code>/);
    expect(sectionOf(doc(), 'Stay up to date')).toContain('./install.sh --no-auto-update');
    expect(sectionOf(doc(), 'Stay up to date')).toContain('./install.sh --auto-update');
    const rules = sectionOf(doc(), 'Add the opt-in rules')!;
    expect(rules).toContain('./install-opinionated-rules.sh');
    expect(rules).toContain(`href="${baseFrom()}/rules/"`);
  });

  test('links the other ways to install, in a section old links can land on', () => {
    const html = doc();
    const at = html.indexOf('<section id="other-ways"');
    expect(at).toBeGreaterThan(-1);
    const section = html.slice(at, html.indexOf('</section>', at));
    expect(section).toContain('>Other ways to install</h2>');
    const urls = Object.values(INSTALL_DOCS);
    expect(urls).toHaveLength(3);
    for (const url of urls) expect(section, url).toContain(`href="${url}"`);
  });

  test('ends on where to go next', () => {
    const next = sectionOf(doc(), 'Where to go next')!;
    for (const path of ['core-principles/', 'task-workflow/', 'skills/']) {
      expect(next, path).toContain(`href="${baseFrom()}/${path}"`);
    }
  });
});

d('/core-principles/ page', () => {
  const doc = () => read('dist/core-principles/index.html');
  const NAMES = [
    'Keep the context window sharp',
    'Offload to files, pick up fresh',
    'Human in the loop',
    'Never guess',
    'Agents learn from their own mistakes',
    'Versatile by design',
  ];

  frame(() => DOCS.corePrinciples);

  test('shows the six ideas in order under the header heading, then the philosophy', () => {
    expect(PRINCIPLES.map((p) => p.name)).toEqual(NAMES);
    expect(headings(doc())).toEqual(['Core ideas behind every skill', ...NAMES, 'A toolkit, not a framework']);
  });

  test('every idea links the pages of the skills that apply it, and its article when it has one', () => {
    for (const { name, skills, article } of PRINCIPLES) {
      const section = sectionOf(doc(), name)!;
      expect(skills.length, name).toBeGreaterThan(0);
      for (const skill of skills) expect(section, `${name}: ${skill}`).toContain(`href="${baseFrom()}/skills/${skill}/"`);
      expect(section.includes('medium.com'), name).toBe(article !== undefined);
      if (article) expect(section, name).toContain(`href="${article.href}"`);
    }
    expect(PRINCIPLES.filter((p) => p.article)).toHaveLength(3);
  });

  test('the philosophy section keeps the anchor the homepage links, and the comparison', () => {
    const html = doc();
    const at = html.indexOf('<section id="a-toolkit-not-a-framework"');
    expect(at).toBeGreaterThan(-1);
    const section = html.slice(at, html.indexOf('</section>', at));
    expect(section).toContain('>A toolkit, not a framework</h2>');
    expect(section).toContain('auto-activating frameworks');
    expect(section).toContain('you drive, the agent assists');
  });
});

d('/rules/ page', () => {
  const doc = () => read('dist/rules/index.html');
  // the name link of each row, without the skill links a row's line may hold
  const rowHrefs = (html: string) =>
    [...html.matchAll(/<a class="text-blue no-underline hover:underline"(?: target="_blank" rel="noopener")? href="([^"]+)">/g)].map((m) => m[1]);

  frame(() => DOCS.rules);

  test('the header heading is an h2, and the intro shows the install script', () => {
    const html = doc();
    const at = html.indexOf('>Opt-in rules that apply in every session</h2>');
    expect(at).toBeGreaterThan(-1);
    const intro = html.slice(at, html.indexOf('</section>', at));
    expect(intro).toContain('./install-opinionated-rules.sh');
  });

  test('lists every toolkit rule in toolkit order, then the snippet, each linking its block or its file', () => {
    const { rules } = readToolkit();
    expect(rules.length).toBeGreaterThan(0);
    const expected = rules.map(({ name }) => {
      const group = GROUPS.find((g) => g.rules.includes(name));
      if (!group) return `${GITHUB_BLOB}/rules/${name}.md`;
      expect(read(`dist/${group.slug}/index.html`), name).toContain(`id="${name}"`);
      return `${baseFrom()}/${group.slug}/#${name}`;
    });
    expect(rowHrefs(doc())).toEqual([...expected, `${GITHUB_BLOB}/${SNIPPET.path}`]);
  });

  test('every row shows its line', () => {
    // a line that names a skill holds a link, so compare the text without the tags
    const text = doc().replace(/<[^>]+>/g, '');
    for (const r of readToolkit().rules) expect(text, r.name).toContain(escape(catalogueLine(r.name, r.description)));
    expect(text).toContain(escape(SNIPPET.line));
  });
});
