import { existsSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { GROUPS, MISCELLANEOUS, unplacedSkills } from '../src/data/groups';
import { WORKFLOW_SECTIONS } from '../src/data/workflow';
import { placeOf, sidebarPaths, sidebarTree, skillPath, type SidebarEntry, type SidebarSection } from '../src/lib/sidebar';
import { readToolkit, toolkitExpected } from '../src/lib/toolkit';
import { baseFrom, escape, layoutPages, read } from './helpers';

type GroupEntry = Extract<SidebarEntry, { kind: 'group' }>;

// per AGENTS.md the page checks only run when a build is present, and then they need the toolkit
const d = existsSync('dist/index.html') && toolkitExpected() ? describe : describe.skip;

describe('sidebar tree', () => {
  // no toolkit needed: every skill a group lists, plus one that no group lists
  const names = () => [...GROUPS.flatMap((g) => g.skills), 'run-nx-checks'];
  const tree = () => sidebarTree(names());
  const groups = (t = tree()) => t[1].entries.filter((e): e is GroupEntry => e.kind === 'group');
  const group = (label: string) => groups().find((g) => g.label === label)!;

  test('has three sections, with their pages in order', () => {
    expect(tree().map((s) => s.title)).toEqual(['Start here', 'Skills', 'Rules']);
    expect(tree()[0].entries).toEqual([
      { kind: 'page', label: 'Getting started', path: 'getting-started/' },
      { kind: 'page', label: 'Core principles', path: 'core-principles/' },
      { kind: 'page', label: 'FAQ', path: 'faq/' },
    ]);
    expect(tree()[1].entries[0]).toEqual({ kind: 'page', label: 'All skills', path: 'skills/' });
    expect(tree()[2].entries).toEqual([{ kind: 'page', label: 'Opinionated rules', path: 'rules/' }]);
  });

  test('lists the groups in GROUPS order under their short names, then Miscellaneous', () => {
    expect(tree()[1].entries.slice(1)).toEqual(groups());
    expect(groups().map((g) => [g.label, g.path])).toEqual([
      ...GROUPS.map((g) => [g.kicker, `${g.slug}/`]),
      ['Miscellaneous', undefined],
    ]);
  });

  test('Task workflow holds its six phases, each with its skills', () => {
    expect(group('Task workflow').lists).toEqual([
      { title: 'Ticket', skills: ['fetch-ticket', 'attach-to-ticket'] },
      { title: 'Refine', skills: ['refine-ticket', 'harden-artifact'] },
      { title: 'Plan', skills: ['create-implementation-plan', 'harden-artifact'] },
      { title: 'Act', skills: ['split-plan-tasks', 'execute-plan-tasks'] },
      { title: 'Consolidate', skills: ['self-review', 'handover'] },
      {
        title: 'Any time',
        skills: [
          'create-manual-test-instructions', 'review-ticket', 'verify-understanding',
          'check-ticket-implementation', 'ensure-self-contained-doc',
        ],
      },
    ]);
  });

  test('every other group is one untitled list in array order', () => {
    for (const g of GROUPS.filter((x) => x.slug !== 'task-workflow')) {
      expect(group(g.kicker).lists, g.slug).toEqual([{ skills: g.skills }]);
    }
  });

  test('harden-artifact and self-review are listed twice, every other skill once', () => {
    const listed = groups().flatMap((g) => g.lists.flatMap((l) => l.skills));
    for (const name of names()) {
      const twice = name === 'harden-artifact' || name === 'self-review';
      expect(listed.filter((n) => n === name), name).toHaveLength(twice ? 2 : 1);
    }
    expect(listed).toHaveLength(names().length + 2);
  });

  test('Miscellaneous holds the skills of no group and has no page, and is absent when every skill is placed', () => {
    expect(group('Miscellaneous')).toEqual({ kind: 'group', label: 'Miscellaneous', lists: [{ skills: ['run-nx-checks'] }] });
    const placed = sidebarTree(GROUPS.flatMap((g) => g.skills));
    expect(groups(placed).map((g) => g.label)).toEqual(GROUPS.map((g) => g.kicker));
  });

  test('lists only the skills it is given', () => {
    const without = sidebarTree(names().filter((n) => n !== 'harden-artifact' && n !== 'grill-me'));
    const listed = groups(without).flatMap((g) => g.lists.flatMap((l) => l.skills));
    expect(listed).not.toContain('harden-artifact');
    expect(listed).not.toContain('grill-me');
    expect(sidebarPaths(without)).not.toContain('skills/grill-me/');
  });

  test('its paths are every page it lists, once', () => {
    const paths = sidebarPaths(tree());
    expect(new Set(paths).size).toBe(paths.length);
    expect([...paths].sort()).toEqual(
      [
        'getting-started/', 'core-principles/', 'faq/', 'skills/', 'rules/',
        ...GROUPS.map((g) => `${g.slug}/`),
        ...names().map((n) => `skills/${n}/`),
      ].sort(),
    );
    for (const path of paths) expect(path).toMatch(/^[^/].*\/$/);
  });

  test('a page is placed under its section, a skill under its home group', () => {
    const place = (path: string) => {
      const found = placeOf(tree(), path);
      return found && `${found.parent} › ${found.label}`;
    };
    expect(place('getting-started/')).toBe('Start here › Getting started');
    expect(place('skills/')).toBe('Skills › All skills');
    expect(place('task-workflow/')).toBe('Skills › Task workflow');
    expect(place('rules/')).toBe('Rules › Opinionated rules');
    expect(place('skills/run-nx-checks/')).toBe('Miscellaneous › run-nx-checks');
    expect(place('skills/self-review/')).toBe('Fresh eyes review › self-review');
    expect(place('skills/harden-artifact/')).toBe('Task workflow › harden-artifact');
    for (const path of ['', 'about/', '404/', 'skills/no-such-skill/']) expect(place(path), path).toBeUndefined();
  });
});

type Item =
  | { kind: 'title' | 'phase'; label: string }
  | { kind: 'group' | 'entry'; label: string; href?: string; current: boolean; open?: boolean };

const NAV = '<nav class="side-tree"';

/** the tree inside the element that carries this class, from its <nav to its </nav> */
const rendering = (html: string, marker: 'side-bar' | 'side-col') => {
  const start = html.indexOf(NAV, html.indexOf(`class="${marker}`));
  return html.slice(start, html.indexOf('</nav>', start) + '</nav>'.length);
};

const link = (html: string) => {
  const a = html.match(/^<a href="([^"]*)">([^<]*)<\/a>$/);
  if (a) return { label: a[2], href: a[1], current: false };
  const span = html.match(/^<span( aria-current="page")?>([^<]*)<\/span>$/);
  if (!span) throw new Error(`neither a link nor a label: ${html}`);
  return { label: span[2], current: span[1] !== undefined };
};

/** one rendering as a flat list: titles, phases, groups and entries in page order */
const items = (nav: string): Item[] =>
  [...nav.matchAll(
    /<div class="side-(title|phase)">([^<]*)<\/div>|<details( open)?>\s*<summary>(.*?)<\/summary>|<li>\s*(<a href="[^"]*">[^<]*<\/a>|<span[^>]*>[^<]*<\/span>)\s*<\/li>/g,
  )].map((m) =>
    m[1] ? { kind: m[1] as 'title' | 'phase', label: m[2] }
    : m[4] !== undefined ? { kind: 'group', ...link(m[4]), open: m[3] !== undefined }
    : { kind: 'entry', ...link(m[5]) },
  );

const isOpen = (tree: SidebarSection[], group: GroupEntry, path: string) =>
  group.path === path || group.label === placeOf(tree, path)?.parent;

/** what a rendering has to hold on the page at `path`, straight from the data */
const expected = (tree: SidebarSection[], path: string): Item[] => {
  const linked = (label: string, to?: string) => ({
    label: escape(label),
    ...(to !== undefined && to !== path ? { href: `${baseFrom()}/${to}` } : {}),
    current: to === path,
  });
  return tree.flatMap((section) => [
    { kind: 'title' as const, label: section.title },
    ...section.entries.flatMap((entry): Item[] =>
      entry.kind === 'page'
        ? [{ kind: 'entry', ...linked(entry.label, entry.path) }]
        : [
            { kind: 'group', ...linked(entry.label, entry.path), open: isOpen(tree, entry, path) },
            ...entry.lists.flatMap((list): Item[] => [
              ...(list.title ? [{ kind: 'phase' as const, label: list.title }] : []),
              ...list.skills.map((name): Item => ({ kind: 'entry', ...linked(name, skillPath(name)) })),
            ]),
          ],
    ),
  ]);
};

// vitest runs a skipped describe's body while collecting, so every read stays inside a test
d('sidebar in the built pages', () => {
  const names = () => readToolkit().skills.map((s) => s.name);
  const tree = () => sidebarTree(names());
  const pageOf = (path: string) => `dist/${path}index.html`;
  const both = (path: string) => {
    const html = read(pageOf(path));
    return [rendering(html, 'side-bar'), rendering(html, 'side-col')];
  };
  const openGroups = (nav: string) => items(nav).filter((i) => i.kind === 'group' && i.open).map((i) => i.label);
  const count = (html: string, part: string) => html.split(part).length - 1;

  test('every page the tree lists shows it twice, once in the bar and once in the column, and no other page shows it', () => {
    const listed = sidebarPaths(tree()).map(pageOf);
    expect(listed.length).toBeGreaterThan(GROUPS.length);
    for (const p of listed) {
      expect(existsSync(p), p).toBe(true);
      const html = read(p);
      expect([count(html, NAV), count(html, 'class="side-bar'), count(html, 'class="side-col')], p).toEqual([2, 1, 1]);
      expect(html.indexOf('class="side-bar'), p).toBeLessThan(html.indexOf('class="side-col'));
      expect(html.indexOf('class="side-col'), p).toBeLessThan(html.indexOf('<main'));
    }
    const others = layoutPages().filter((p) => !listed.includes(p));
    for (const p of ['dist/index.html', 'dist/about/index.html', 'dist/404.html']) expect(others, p).toContain(p);
    for (const p of others) {
      const html = read(p);
      expect([count(html, NAV), count(html, 'side-bar'), count(html, 'side-col')], p).toEqual([0, 0, 0]);
    }
  });

  test('on every page, both renderings hold exactly the tree of the data, with the page marked and its home group open', () => {
    for (const path of sidebarPaths(tree())) {
      for (const nav of both(path)) expect(items(nav), path).toEqual(expected(tree(), path));
    }
  });

  test('on a page where nothing in the Skills section is current, every entry and every group name is a link', () => {
    for (const nav of both('getting-started/')) {
      const list = items(nav);
      expect(list.filter((i) => i.kind === 'title').map((i) => i.label)).toEqual(['Start here', 'Skills', 'Rules']);
      expect(list.filter((i) => i.kind === 'group').map((i) => [i.label, 'href' in i ? i.href : undefined])).toEqual([
        ...GROUPS.map((g) => [escape(g.kicker), `${baseFrom()}/${g.slug}/`]),
        ...(unplacedSkills(names()).length ? [[MISCELLANEOUS, undefined]] : []),
      ]);
      for (const name of names()) {
        const twice = name === 'harden-artifact' || name === 'self-review';
        expect(count(nav, `<a href="${baseFrom()}/skills/${name}/">${name}</a>`), name).toBe(twice ? 2 : 1);
      }
      expect(list.filter((i) => i.kind === 'phase').map((i) => i.label)).toEqual([
        'Ticket', 'Refine', 'Plan', 'Act', 'Consolidate', 'Any time',
      ]);
      // a phase title is plain text between the lists, never a link
      expect(nav).not.toMatch(/<a\b[^>]*>(?:Ticket|Refine|Plan|Act|Consolidate|Any time)<\/a>/);
      for (const rule of readToolkit().rules) expect(nav, rule.name).not.toContain(rule.name);
      expect(nav).not.toContain('About');
    }
  });

  test(`${MISCELLANEOUS} lists exactly the skills of no group, under a name that is not a link`, () => {
    const unplaced = unplacedSkills(names());
    for (const nav of both('getting-started/')) {
      const list = items(nav);
      const at = list.findIndex((i) => i.kind === 'group' && i.label === MISCELLANEOUS);
      if (!unplaced.length) {
        expect(at).toBe(-1);
        continue;
      }
      expect(list[at]).toEqual({ kind: 'group', label: MISCELLANEOUS, current: false, open: false });
      const next = list.findIndex((i, n) => n > at && i.kind !== 'entry');
      expect(list.slice(at + 1, next).map((i) => i.label)).toEqual(unplaced);
      expect(nav).toContain(`<summary><span>${MISCELLANEOUS}</span></summary>`);
    }
  });

  test('the entries marked as current are exactly the entries of the page, and none is a link', () => {
    for (const path of sidebarPaths(tree())) {
      const twice = path === 'skills/harden-artifact/' || path === 'skills/self-review/';
      for (const nav of both(path)) {
        const current = items(nav).filter((i) => 'current' in i && i.current);
        expect(current, path).toHaveLength(twice ? 2 : 1);
        expect(count(nav, 'aria-current="page"'), path).toBe(current.length);
        expect(nav, path).not.toMatch(/<a\b[^>]*aria-current/);
        expect(nav, path).not.toContain(`href="${baseFrom()}/${path}"`);
      }
    }
  });

  test('the only open group is the page itself or the home group of the skill', () => {
    const [unplaced] = unplacedSkills(names());
    const OPEN: [string, string[]][] = [
      ['getting-started/', []],
      ['skills/', []],
      ['task-workflow/', ['Task workflow']],
      ['skills/refine-ticket/', ['Task workflow']],
      ['skills/harden-artifact/', ['Task workflow']],
      ['skills/self-review/', ['Fresh eyes review']],
      ...(unplaced ? [[`skills/${unplaced}/`, [MISCELLANEOUS]] as [string, string[]]] : []),
    ];
    for (const [path, open] of OPEN) {
      for (const nav of both(path)) expect(openGroups(nav), path).toEqual(open);
    }
  });

  test('every fold is a details element, and nothing in a rendering needs a script or trips a whole-page check', () => {
    const groups = tree()[1].entries.filter((e) => e.kind === 'group').length;
    for (const path of sidebarPaths(tree())) {
      for (const nav of both(path)) {
        expect(count(nav, '<details'), path).toBe(groups);
        expect(count(nav, '<summary>'), path).toBe(groups);
        for (const banned of ['<button', '<script', 'onclick', 'class="kicker', '<b class="sk">', ' id="', '<section', 'Next step:', 'aria-current="step"']) {
          expect(nav, `${path}: ${banned}`).not.toContain(banned);
        }
      }
      // the small-screen bar folds with a details element too
      expect(read(pageOf(path)), path).toMatch(/<details class="side-bar[^"]*">\s*<summary/);
    }
  });

  test('the closed bar shows where the page sits', () => {
    const [unplaced] = unplacedSkills(names());
    const PLACES: [string, string][] = [
      ['getting-started/', 'Start here › Getting started'],
      ['skills/', 'Skills › All skills'],
      ['task-workflow/', 'Skills › Task workflow'],
      ['rules/', 'Rules › Opinionated rules'],
      ['skills/self-review/', 'Fresh eyes review › self-review'],
      ['skills/harden-artifact/', 'Task workflow › harden-artifact'],
      ...(unplaced ? [[`skills/${unplaced}/`, `${MISCELLANEOUS} › ${unplaced}`] as [string, string]] : []),
    ];
    const shown = (path: string) =>
      read(pageOf(path)).match(/<details class="side-bar[^"]*">\s*<summary[^>]*>(.*?)<\/summary>/)![1]
        .replace(/<[^>]+>/g, '').replace(/&rsaquo;/g, '›').replace(/&amp;/g, '&');
    for (const [path, place] of PLACES) expect(shown(path), path).toBe(place);
    for (const path of sidebarPaths(tree())) {
      const place = placeOf(tree(), path)!;
      expect(shown(path), path).toBe(`${place.parent} › ${place.label}`);
    }
  });

  test('the phases of Task workflow and their skills are the sections of /task-workflow/', () => {
    const html = read('dist/task-workflow/index.html');
    const at = (id: string) => html.indexOf(`<section id="${id}"`);
    const sections = WORKFLOW_SECTIONS.map(({ id }, i) => {
      const section = html.slice(at(id), i + 1 < WORKFLOW_SECTIONS.length ? at(WORKFLOW_SECTIONS[i + 1].id) : at('plans-directory'));
      const rows = [...section.matchAll(/<a(?: id="[a-z0-9-]+")? class="text-blue no-underline hover:underline" href="[^"]*\/skills\/([a-z0-9-]+)\/">/g)].map((m) => m[1]);
      // Consolidate links self-review in its text, above the rows
      const before = id === 'consolidate' && section.includes(`href="${baseFrom()}/skills/self-review/"`) ? ['self-review'] : [];
      return { title: section.match(/<div class="kicker[^"]*">([^<]*)<\/div>/)![1], skills: [...before, ...rows] };
    });
    for (const nav of both('task-workflow/')) {
      const list = items(nav);
      const from = list.findIndex((i) => i.kind === 'group' && i.label === 'Task workflow');
      const to = list.findIndex((i, n) => n > from && (i.kind === 'group' || i.kind === 'title'));
      const phases: { title: string; skills: string[] }[] = [];
      for (const item of list.slice(from + 1, to)) {
        if (item.kind === 'phase') phases.push({ title: item.label, skills: [] });
        else phases.at(-1)!.skills.push(item.label);
      }
      expect(phases).toEqual(sections);
    }
  });
});
