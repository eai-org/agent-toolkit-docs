import { existsSync, readdirSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { CATALOGUE_DESCRIPTION, CATALOGUE_LINES, CATALOGUE_TITLE, SNIPPET, catalogueLine } from '../src/data/catalogue';
import { DOCS } from '../src/data/docs';
import { GROUPS, MISCELLANEOUS, siblingsOf, unplacedSkills } from '../src/data/groups';
import { FAQ } from '../src/data/faq';
import { AGENTS, PUBLISHER, REPO_URL, SITE_SENTENCE } from '../src/data/site';
import { SKILL_PAGES } from '../src/data/skill-pages';
import { demoText, readSpec } from '../src/lib/demo-text';
import { namePattern } from '../src/lib/link-names';
import { contentPaths } from '../src/lib/pages';
import { sidebarPaths, sidebarTree } from '../src/lib/sidebar';
import { GITHUB_BLOB, readToolkit, toolkitExpected } from '../src/lib/toolkit';
import { agentWords, baseFrom, casts, escape, escapeRegExp, layoutPages, metaDescription, read, sectionOf } from './helpers';

// per AGENTS.md the page checks only run when a build is present
const d = existsSync('dist/index.html') ? describe : describe.skip;

const sentences = (text: string) => text.split(/[.!?](?=\s|$)/).filter((x) => x.trim());

describe('the fixed sentence', () => {
  test('names the five agents as examples and the publisher', () => {
    for (const agent of AGENTS) expect(SITE_SENTENCE).toContain(agent);
    expect(SITE_SENTENCE).toContain('such as');
    expect(SITE_SENTENCE).toContain(PUBLISHER);
  });
});

describe('FAQ data', () => {
  test('four entries, each answered in at most three sentences that name no skill', () => {
    expect(FAQ).toHaveLength(4);
    // no build needed here, so no toolkit checkout either: the name check skips without one
    const skill = toolkitExpected() ? namePattern(readToolkit().skills.map((s) => s.name)) : null;
    for (const { q, a } of FAQ) {
      expect(sentences(a).length, q).toBeLessThanOrEqual(3);
      expect(a, q).not.toContain(SITE_SENTENCE);
      if (skill) expect([...a.matchAll(skill)].map((m) => m[2]), q).toEqual([]);
    }
  });
});

const WORKFLOW_ARTICLE =
  'https://medium.com/engineering-in-the-age-of-ai/how-i-use-ai-agents-to-solve-programming-tasks-daily-2a68a5828b8e';
const AGENTWHEEL_DOC =
  'https://github.com/eai-org/agent-toolkit/blob/main/docs/install-with-agentwheel.md';
const SKILLSSH_DOC =
  'https://github.com/eai-org/agent-toolkit/blob/main/docs/install-skills.md#install-via-skillssh';
const PLUGIN_DOC =
  'https://github.com/eai-org/agent-toolkit/blob/main/docs/install-skills.md#install-via-claude-code-plugin-marketplace';
const README_INSTALL = 'https://github.com/eai-org/agent-toolkit#how-to-install-the-skills';

d('homepage', () => {
  const ORDER = [
    'a star on GitHub',
    'Different projects, same repetitive tasks',
    'Skills for everyday software engineering',
    'Core ideas behind every skill',
    'A toolkit, not a framework',
    'Opinionated rules',
    'Got an issue or an idea? Tell us on GitHub.',
    'agent-toolkit · MIT',
  ];

  test.each(ORDER)('contains %s', (s) => expect(read('dist/index.html')).toContain(s));

  test('blocks appear in the approved order', () => {
    const html = read('dist/index.html');
    let pos = -1;
    for (const s of ORDER) {
      const next = html.indexOf(s);
      expect(next, s).toBeGreaterThan(pos);
      pos = next;
    }
  });

  test('carries exactly one demo, the hero', () => {
    expect(casts(read('dist/index.html'))).toEqual(['01-hero-voice.cast']);
  });

  test('has a card for every group in the whats-inside grid', () => {
    const html = read('dist/index.html');
    expect(html).toContain('id="whats-inside"');
    for (const group of GROUPS) {
      expect(html, group.slug).toContain(`${baseFrom()}/${group.slug}/"`);
    }
  });

  test('every card shows its derived count', () => {
    const html = read('dist/index.html');
    for (const group of GROUPS) expect(html, group.slug).toContain(`>${group.count}</span>`);
  });

  test('the two article links moved to their group pages', () => {
    const html = read('dist/index.html');
    expect(html).not.toContain('Read more about the task workflow');
    expect(html).not.toContain('Read more about the authoring skills');
    expect(html).not.toContain(WORKFLOW_ARTICLE);
  });

  test('the rules block links the rules page', () => {
    const html = read('dist/index.html');
    const from = html.slice(html.indexOf('>Opinionated rules</div>'));
    const section = from.slice(0, from.indexOf('</section>'));
    const href = `href="${baseFrom()}/rules/"`;
    expect(section).toContain(href);
    const tag = section.slice(section.lastIndexOf('<a', section.indexOf(href)), section.indexOf('>', section.indexOf(href)));
    expect(tag).not.toContain('target=');
    expect(html).not.toContain('tree/main#rules');
    expect(html).not.toContain('skills/#rules');
  });

  test('the principles and the philosophy each link the principles page once', () => {
    const html = read('dist/index.html');
    const href = new RegExp(`href="${escapeRegExp(baseFrom())}/core-principles/[^"]*"`, 'g');
    for (const heading of ['Core ideas behind every skill', 'A toolkit, not a framework']) {
      const section = sectionOf(html, heading);
      expect(section, heading).toBeDefined();
      expect(section!.match(href) ?? [], heading).toHaveLength(1);
    }
    expect(sectionOf(html, 'A toolkit, not a framework')).toContain(
      `href="${baseFrom()}/core-principles/#a-toolkit-not-a-framework"`,
    );
  });

  test('whats-inside points to the catalogue', () => {
    const html = read('dist/index.html');
    const from = html.slice(html.indexOf('id="whats-inside"'));
    const section = from.slice(0, from.indexOf('</section>'));
    expect(section).toContain('Looking for one skill by name?');
    expect(section).toContain('>Every skill &rarr;</a>');
    expect(section).toContain(`href="${baseFrom()}/skills/"`);
  });

  test('the rules block links the mothertongue rule', () => {
    expect(read('dist/index.html')).toContain(
      'href="https://github.com/eai-org/agent-toolkit/blob/main/docs/use-my-mothertongue-rule.md"',
    );
  });

  const heroSlice = () => {
    const html = read('dist/index.html');
    const start = html.indexOf('id="install"');
    return html.slice(start, html.indexOf('a star on GitHub', start));
  };

  test('the hero keeps the install anchor', () => {
    expect(read('dist/index.html')).toContain('id="install"');
  });

  test('the hero discloses auto-update and links the other install channels', () => {
    const hero = heroSlice();
    for (const url of [AGENTWHEEL_DOC, SKILLSSH_DOC, PLUGIN_DOC, README_INSTALL]) {
      expect(hero).toContain(`href="${url}"`);
    }
    expect(hero).toContain('--no-auto-update');
    expect(hero.split('Other ways to install').length - 1).toBe(1);
    expect(hero).not.toContain('Other ways to install &rarr;');
    expect(hero).not.toContain('Other ways to install →');
    expect(hero).not.toContain('target=');
  });

  test('the meta description names the agents', () => {
    const desc = metaDescription(read('dist/index.html'))!;
    for (const agent of AGENTS) expect(desc, agent).toContain(agent);
  });

  test('no em dashes left on the homepage', () => {
    expect((read('dist/index.html').match(/—/g) ?? []).length).toBe(0);
  });
});

d('FAQ page', () => {
  const doc = () => read('dist/faq/index.html');

  test('shows the four questions, each answered in at most three sentences', () => {
    for (const { q, a } of FAQ) {
      expect(doc(), q).toContain(`>${escape(q)}</h2>`);
      const shown = doc().slice(doc().indexOf(`>${escape(q)}</h2>`)).match(/<p class="text-muted">([\s\S]*?)<\/p>/)![1];
      const text = shown.replace(/<[^>]+>/g, '').trim();
      expect(text, q).toBe(escape(a.replace(/`/g, '')));
      expect(sentences(text).length, q).toBeLessThanOrEqual(3);
    }
  });

  // from <main on: the top bar and the sidebar link some of the same pages
  test('links what its answers point to', () => {
    const main = doc().slice(doc().indexOf('<main'));
    for (const { more } of FAQ.filter((x) => x.more)) {
      expect(main).toContain(`href="${more!.internal ? baseFrom() : ''}${more!.href}"`);
    }
    expect(main).toContain(`href="${baseFrom()}/getting-started/"`);
  });
});

d('about page', () => {
  const doc = () => read('dist/about/index.html');

  test('carries its title and meta description', () => {
    expect(doc()).toContain('<title>About us · agent-toolkit</title>');
    expect(doc()).toContain(
      '<meta name="description" content="agent-toolkit is made by Engineering in the Age of AI: free, MIT-licensed skills and rules, each used, tested and refined in real-world projects.">',
    );
  });

  test('"About us" is the only h1, over the EAI heading', () => {
    const headings = [...doc().matchAll(/<h1[^>]*>([^<]*)<\/h1>/g)].map((m) => m[1]);
    expect(headings).toEqual(['About us']);
    expect(doc()).toContain('>Engineering in the Age of AI</h2>');
  });

  test('links the three channels', () => {
    expect(doc()).toContain('href="https://medium.com/engineering-in-the-age-of-ai"');
    expect(doc()).toContain('href="https://discord.com/invite/QaMTM8Cqy5"');
    expect(doc()).toContain('href="https://www.linkedin.com/company/engineering-in-the-age-of-ai/"');
  });

  test('closes on the free software blurb', () => {
    expect(doc()).toMatch(/released\s+under the MIT license/);
    expect(doc()).toContain('href="https://github.com/eai-org/agent-toolkit"');
  });

  test('plays no demos', () => {
    expect(casts(doc())).toEqual([]);
  });
});

d('site-wide', () => {
  const EXPECTED = [
    'dist/index.html',
    'dist/about/index.html',
    'dist/skills/index.html',
    'dist/404.html',
    'dist/faq/index.html',
    'dist/rules/index.html',
    'dist/getting-started/index.html',
    'dist/core-principles/index.html',
    ...GROUPS.map((g) => `dist/${g.slug}/index.html`),
  ];

  test('every page was built', () => {
    const pages = layoutPages();
    for (const p of EXPECTED) expect(pages, p).toContain(p);
  });

  test("every spec's cast plays on at least one page", () => {
    const played = new Set(layoutPages().flatMap((p) => casts(read(p))));
    const specs = readdirSync('demos/specs').filter((f) => f.endsWith('.yaml'));
    expect(specs.length).toBeGreaterThan(0);
    for (const spec of specs) expect(played, spec).toContain(spec.replace(/\.yaml$/, '.cast'));
    expect(played.size).toBe(specs.length);
  });

  test('every page can switch theme, without a flash of the wrong one', () => {
    for (const p of layoutPages()) {
      expect(read(p), p).toContain('class="theme-toggle');
      // the pre-paint read has to stay inline in <head>, a bundled script runs too late
      expect(read(p), p).toMatch(/<script>[^<]*localStorage\.getItem\('theme'\)/);
    }
  });

  // an inline script in the body, like the sidebar's, runs before a stylesheet that is linked after it
  test('every page links its stylesheets in the head', () => {
    for (const p of layoutPages()) {
      const html = read(p);
      const links = [...html.matchAll(/<link rel="stylesheet"/g)].map((m) => m.index);
      expect(links.length, p).toBeGreaterThan(0);
      for (const at of links) expect(at, p).toBeLessThan(html.indexOf('<body'));
    }
  });

  test('every page has its own canonical URL', () => {
    const pages = layoutPages();
    const canonicals = pages.map((p) => read(p).match(/rel="canonical" href="([^"]+)"/)?.[1]);
    expect(new Set(canonicals).size).toBe(pages.length);
    for (const c of canonicals) expect(c).toBeTruthy();
  });

  test('every page has its own title', () => {
    const pages = layoutPages();
    const titles = pages.map((p) => read(p).match(/<title>([^<]*)<\/title>/)?.[1]);
    for (const t of titles) expect(t).toBeTruthy();
    expect(new Set(titles).size).toBe(pages.length);
  });

  test('no curly apostrophes anywhere', () => {
    for (const p of layoutPages()) expect(read(p), p).not.toMatch(/[‘’]/);
  });

  test('em dashes only in the use-conversational-language text and in pink demo replies', () => {
    const dashes = (x: string) => (x.match(/—/g) ?? []).length;
    for (const p of layoutPages()) {
      const html = read(p);
      const fromDemos = casts(html)
        .flatMap((c) => demoText(readSpec(c.replace(/\.cast$/, ''))))
        .reduce((n, item) => n + (item.kind === 'output' && item.color === 'pink' ? dashes(item.text) : 0), 0);
      const own = p === 'dist/skills/use-conversational-language/index.html' ? 2 : 0;
      expect(dashes(html), p).toBe(own + fromDemos);
    }
  });

  test('every demo has a text version that holds its spec in order', () => {
    let checked = 0;
    for (const p of layoutPages()) {
      const html = read(p);
      for (const m of html.matchAll(/data-cast="[^"]*\/(\d{2}-[a-z-]+)\.cast"/g)) {
        const start = html.indexOf('<details class="demo-text', m.index);
        expect(start, `${p} ${m[1]}`).toBeGreaterThan(-1);
        const block = html.slice(start, html.indexOf('</details>', start));
        expect(block, `${p} ${m[1]}`).toContain('Read this demo as text');
        const expected = demoText(readSpec(m[1])).flatMap((item) =>
          item.kind === 'input' ? [...(item.skill ? [item.skill] : []), item.text]
          : item.kind === 'output' ? [item.text]
          : item.options.flatMap((o) => (o.recommended ? [o.text, '(recommended)'] : [o.text])),
        );
        let pos = 0;
        for (const text of expected) {
          const at = block.indexOf(escape(text), pos);
          expect(at, `${p} ${m[1]}: ${text}`).toBeGreaterThan(-1);
          pos = at + escape(text).length;
        }
        expect(block.match(/\(recommended\)/g)?.length ?? 0, `${p} ${m[1]}`).toBe(
          expected.filter((x) => x === '(recommended)').length,
        );
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(0);
  });

  test('every page holds the fixed sentence once and links the FAQ', () => {
    for (const p of layoutPages()) {
      expect(read(p).split(escape(SITE_SENTENCE)).length - 1, p).toBe(1);
      expect(read(p), p).toContain(`href="${baseFrom()}/faq/"`);
    }
  });

  test('every page carries JSON-LD that parses and names the toolkit, MIT, the repo and the publisher', () => {
    for (const p of layoutPages()) {
      const blocks = [...read(p).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
      expect(blocks.length, p).toBeGreaterThan(0);
      for (const [, json] of blocks) {
        const data = JSON.parse(json);
        expect(data.name, p).toBe('agent-toolkit');
        expect(data.license, p).toContain('MIT');
        expect(data.codeRepository, p).toBe(REPO_URL);
        expect(data.publisher?.name, p).toBe(PUBLISHER);
      }
    }
  });

  test('every page that is not a skill page keeps the site card as its preview picture', () => {
    for (const p of layoutPages().filter((x) => !/^dist\/skills\/[^/]+\/index\.html$/.test(x))) {
      expect(read(p), p).toContain(`<meta property="og:image" content="https://eai-org.github.io${baseFrom()}/social-card.png">`);
    }
  });

  test('no title and no category page description names an agent', () => {
    for (const p of layoutPages()) {
      const title = read(p).match(/<title>([^<]*)<\/title>/)![1];
      for (const agent of agentWords) expect(title, p).not.toContain(agent);
    }
    for (const g of GROUPS) {
      const desc = metaDescription(read(`dist/${g.slug}/index.html`))!;
      for (const agent of agentWords) expect(desc, g.slug).not.toContain(agent);
    }
  });

  test('install works from every page', () => {
    for (const p of layoutPages()) expect(read(p), p).toContain(`href="${baseFrom()}/#install"`);
  });

  test('the nav reaches the About page from every page', () => {
    for (const p of layoutPages()) expect(read(p), p).toContain(`href="${baseFrom()}/about/"`);
  });

  test('the nav opens the docs from every page', () => {
    const docs = new RegExp(`<a href="${escapeRegExp(baseFrom())}/getting-started/"[^>]*>Docs</a>`);
    for (const p of layoutPages()) {
      const html = read(p);
      expect(html.slice(0, html.indexOf('</nav>')), p).toMatch(docs);
    }
  });

  test('the homepage, the 404 page and every page with the sidebar link the catalogue', () => {
    const paths = sidebarPaths(sidebarTree(readToolkit().skills.map((s) => s.name))).filter((path) => path !== 'skills/');
    expect(paths.length).toBeGreaterThan(GROUPS.length);
    for (const p of ['dist/index.html', 'dist/404.html', ...paths.map((path) => `dist/${path}index.html`)]) {
      expect(read(p), p).toContain(`href="${baseFrom()}/skills/"`);
    }
  });

  test('every page links the sitemap', () => {
    const link = `<link rel="sitemap" type="application/xml" href="${baseFrom()}/sitemap.xml">`;
    for (const p of layoutPages()) expect(read(p), p).toContain(link);
  });

  test('every group page keeps going to its two siblings', () => {
    for (const group of GROUPS) {
      const html = read(`dist/${group.slug}/index.html`);
      const keep = html.slice(html.indexOf('Keep going</div>'));
      const section = keep.slice(0, keep.indexOf('</section>'));
      for (const sibling of siblingsOf(group.slug)) {
        expect(section, `${group.slug} -> ${sibling.slug}`).toContain(`href="${baseFrom()}/${sibling.slug}/"`);
      }
    }
  });

  test('every internal link lands on a built page or file and an id, and no page repeats an id', () => {
    const ids = (html: string) => [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const internal = new RegExp(`href="${escapeRegExp(baseFrom())}/([^"#]*)(?:#([^"]+))?"`, 'g');
    // a path either names a page (dist/<path>/index.html) or a file such as favicon.svg
    const targetOf = (path: string) => {
      const page = path ? `dist/${path.replace(/\/$/, '')}/index.html` : 'dist/index.html';
      return existsSync(page) ? page : `dist/${path}`;
    };
    let checked = 0;
    for (const p of layoutPages()) {
      const html = read(p);
      const all = ids(html);
      const dupes = all.filter((id, i) => all.indexOf(id) !== i);
      expect(dupes, p).toEqual([]);
      for (const m of html.matchAll(/href="#([^"]+)"/g)) expect(all, `${p} #${m[1]}`).toContain(m[1]);
      for (const m of html.matchAll(internal)) {
        const target = targetOf(m[1]);
        expect(existsSync(target), `${p} -> ${m[1]}`).toBe(true);
        if (m[2]) expect(ids(read(target)), `${p} -> ${m[1]}#${m[2]}`).toContain(m[2]);
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(0);
  });

  test('no link points at a skill anchor on a group page', () => {
    const slugs = GROUPS.map((g) => g.slug).join('|');
    const skills = new Set(readToolkit().skills.map((s) => s.name));
    const old = new RegExp(`href="[^"]*/(?:${slugs})/#([a-z0-9-]+)"`, 'g');
    for (const p of layoutPages()) {
      const hits = [...read(p).matchAll(old)].filter((m) => skills.has(m[1])).map((m) => m[0]);
      expect(hits, p).toEqual([]);
    }
  });

  test('no separator line spans the full viewport width', () => {
    for (const p of layoutPages()) expect(read(p), p).not.toMatch(/<section[^>]*border-t/);
  });

  test('a skill name in body text is a link to its page', () => {
    const base = escapeRegExp(baseFrom());
    const skills = readToolkit().skills.map((s) => s.name);
    const slugs = GROUPS.map((g) => g.slug).join('|');
    const pattern = namePattern(skills)!;
    // names the site already writes about have to be linked, a brand new toolkit skill only warns
    const held = new Set([
      ...GROUPS.flatMap((g) => g.skills),
      ...Object.keys(CATALOGUE_LINES),
      ...Object.keys(SKILL_PAGES),
      ...readdirSync('src/components/skills').map((f) => f.replace(/\.astro$/, '')),
    ]);
    const strip = [
      /<script\b[\s\S]*?<\/script>/g,
      /<style\b[\s\S]*?<\/style>/g,
      /<code\b[\s\S]*?<\/code>/g,
      /<pre\b[\s\S]*?<\/pre>/g,
      /<h([1-6])\b[\s\S]*?<\/h\1>/g,
      /<details class="demo-text"[\s\S]*?<\/details>/g,
      new RegExp(`<a\\b[^>]*href="${base}/(?:skills/[a-z0-9-]+|${slugs})/"[^>]*>[\\s\\S]*?</a>`, 'g'),
      /<[^>]+>/g,
    ];
    const failures: string[] = [];
    const warnings: string[] = [];
    for (const p of layoutPages()) {
      const html = read(p);
      let text = html.slice(html.indexOf('<body'));
      for (const re of strip) text = text.replace(re, ' ');
      const own = p.match(/^dist\/skills\/([^/]+)\/index\.html$/)?.[1];
      for (const m of text.matchAll(pattern)) {
        if (m[2] === own) continue;
        const context = text.slice(Math.max(0, m.index - 40), m.index + m[0].length + 20).replace(/\s+/g, ' ');
        (held.has(m[2]) ? failures : warnings).push(`${p}: ${m[2]} in "${context}"`);
      }
    }
    if (warnings.length) console.warn(`toolkit skill names in the copy that are not links:\n${warnings.join('\n')}`);
    expect(failures).toEqual([]);
  });
});

d('sitemap', () => {
  const locs = () => [...read('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  test('lists exactly the content pages', () => {
    const paths = contentPaths(readToolkit().skills.map((s) => s.name));
    expect(locs()).toEqual(paths.map((path) => `https://eai-org.github.io${baseFrom()}/${path}`));
  });

  // the test above builds its list with contentPaths too, so it can't see a page that list lacks
  test('lists every docs page', () => {
    for (const { path } of Object.values(DOCS)) {
      expect(locs(), path).toContain(`https://eai-org.github.io${baseFrom()}/${path}`);
    }
  });

  test('every listed page was built, and neither the 404 page nor a redirect is listed', () => {
    const root = `https://eai-org.github.io${baseFrom()}/`;
    for (const loc of locs()) {
      expect(loc.startsWith(root), loc).toBe(true);
      expect(existsSync(`dist/${loc.slice(root.length)}index.html`), loc).toBe(true);
      const segments = loc.slice(root.length).split('/');
      expect(segments).not.toContain('404');
      expect(segments).not.toContain('conversational-language');
    }
  });
});

d('404 page', () => {
  const doc = () => read('dist/404.html');

  test('links the homepage and the catalogue, and stays out of search engines', () => {
    expect(doc()).toContain('<title>Page not found · agent-toolkit</title>');
    const main = doc().slice(doc().indexOf('<main'));
    expect(main).toContain(`href="${baseFrom()}/"`);
    expect(main).toContain(`href="${baseFrom()}/skills/"`);
    expect(doc()).toContain('<meta name="robots" content="noindex">');
  });

  test('no other page is kept out of search engines', () => {
    for (const p of layoutPages().filter((x) => x !== 'dist/404.html')) {
      expect(read(p), p).not.toContain('name="robots"');
    }
  });
});

d('old /conversational-language URL', () => {
  test('redirects to /talking-to-humans/ under the build base', () => {
    const stub = read('dist/conversational-language/index.html');
    expect(stub).toContain(`content="0;url=${baseFrom()}/talking-to-humans/"`);
    expect(stub).toContain(`href="https://eai-org.github.io${baseFrom()}/talking-to-humans/"`);
  });
});

d('catalogue page', () => {
  const doc = () => read('dist/skills/index.html');
  const main = () => doc().slice(doc().indexOf('<main'));
  const names = () => {
    const { skills, rules } = readToolkit();
    return { skills, rules };
  };
  // the name that heads a row, never a skill name linked inside another row's line
  const rowNames = (html: string, n: string) => [
    ...html.matchAll(new RegExp(`(?<!class="sk-link" href="[^"]*">)<b class="sk">${n}</b>`, 'g')),
  ];

  test('carries its title and meta description', () => {
    expect(doc()).toContain(`<title>${CATALOGUE_TITLE} · agent-toolkit</title>`);
    expect(doc()).toContain(`<meta name="description" content="${CATALOGUE_DESCRIPTION}">`);
  });

  test('has one h1, the heading and the intro', () => {
    const headings = [...doc().matchAll(/<h1[^>]*>([^<]*)<\/h1>/g)].map((m) => m[1]);
    expect(headings).toEqual(['All skills']);
    expect(doc()).toContain('>Every skill, on one page</h2>');
    expect(doc()).toContain('Everything the toolkit ships as a skill, group by group.');
    expect(casts(doc())).toEqual([]);
  });

  test('is about skills only: no title, heading or description mentions a rule', () => {
    const title = doc().match(/<title>([^<]*)<\/title>/)![1];
    const h1 = doc().match(/<h1[^>]*>([^<]*)<\/h1>/)![1];
    const h2 = main().match(/<h2[^>]*>([^<]*)<\/h2>/)![1];
    expect(h2).toBe('Every skill, on one page');
    for (const text of [title, h1, h2, metaDescription(doc())!]) expect(text).not.toMatch(/rule/i);
  });

  test('links every skill on GitHub', () => {
    const { skills } = names();
    for (const s of skills) expect(doc(), s.name).toContain(`href="${GITHUB_BLOB}/skills/${s.name}/SKILL.md"`);
  });

  test('keeps the old rules anchor once, on a line that links the rules page', () => {
    const html = doc();
    expect(html.split('id="rules"')).toHaveLength(2);
    const from = html.lastIndexOf('<', html.indexOf('id="rules"'));
    const tag = html.slice(from + 1).match(/^[a-z0-9]+/)![0];
    const element = html.slice(from, html.indexOf(`</${tag}>`, from));
    expect(element).toContain(`href="${baseFrom()}/rules/"`);
  });

  test('links every group and every skill to its page', () => {
    const { skills } = names();
    for (const s of skills) {
      expect(doc(), s.name).toContain(
        `href="${baseFrom()}/skills/${s.name}/"><b class="sk">${s.name}</b>`,
      );
    }
    for (const g of GROUPS) expect(main(), g.slug).toContain(`href="${baseFrom()}/${g.slug}/"`);
  });

  test('shows every skill once, and no row for a rule', () => {
    const { skills, rules } = names();
    const html = doc();
    for (const s of skills) expect(rowNames(html, s.name), s.name).toHaveLength(1);
    for (const n of [...rules.map((r) => r.name), SNIPPET.name]) expect(rowNames(html, n), n).toHaveLength(0);
    for (const r of rules) expect(html, r.name).not.toContain(`href="${GITHUB_BLOB}/rules/${r.name}.md"`);
    expect(html).not.toContain(`href="${GITHUB_BLOB}/${SNIPPET.path}"`);
  });

  test(`unplaced skills sit under ${MISCELLANEOUS}`, () => {
    const { skills } = names();
    const unplaced = unplacedSkills(skills.map((s) => s.name));
    const html = main();
    const title = `>${MISCELLANEOUS}</div>`;
    if (!unplaced.length) return expect(html).not.toContain(title);
    const from = html.indexOf(title);
    const to = html.indexOf('id="rules"');
    expect(from).toBeGreaterThan(-1);
    for (const name of unplaced) {
      const at = rowNames(html, name)[0]?.index ?? -1;
      expect(at, name).toBeGreaterThan(from);
      expect(at, name).toBeLessThan(to);
    }
  });

  test('run-nx-checks row carries its chip and opt-out command', () => {
    expect(doc()).toContain('Nx workspaces only');
    expect(doc()).toContain('--exclude run-nx-checks');
  });

  test('every row shows its line', () => {
    const { skills } = names();
    // a line that names a skill holds a link, so compare the text without the tags
    const text = doc().replace(/<[^>]+>/g, '');
    for (const i of skills) expect(text, i.name).toContain(escape(catalogueLine(i.name, i.description)));
  });
});
