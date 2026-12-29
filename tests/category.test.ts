import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { GROUPS, siblingsOf } from '../src/data/groups';
import { RPAC, WORKFLOW_SECTIONS } from '../src/data/workflow';
import { toolkitDir } from '../src/lib/toolkit';
import { baseFrom, casts, read, stageBox } from './helpers';

// per AGENTS.md the page checks only run when a build is present
const d = existsSync('dist/index.html') ? describe : describe.skip;

const MEDIUM = 'https://medium.com/engineering-in-the-age-of-ai';
const PLUGIN_DOC = 'https://github.com/eai-org/agent-toolkit/blob/main/docs/install-skills.md#install-via-claude-code-plugin-marketplace';
const MOTHERTONGUE_DOC = 'https://github.com/eai-org/agent-toolkit/blob/main/docs/use-my-mothertongue-rule.md';

// titles carry the entity encoding of the built HTML
const categoryPages = [
  {
    slug: 'task-workflow',
    title: 'Task workflow · agent-toolkit',
    description:
      'Refine-Plan-Act-Consolidate (RPAC): skills that take a bug fix or a new feature from ticket to reviewed code, each phase handing a file to the next.',
    pageTitle: 'Task workflow skills',
    heading: 'Refine-Plan-Act-Consolidate (RPAC)',
    casts: ['02-refine-ticket.cast', '10-execute-plan.cast'],
    links: [
      `${MEDIUM}/how-i-use-ai-agents-to-solve-programming-tasks-daily-2a68a5828b8e`,
      `${MEDIUM}/the-refine-plan-act-pattern-for-agentic-ai-coding-59ee013e4427`,
    ],
  },
  {
    slug: 'pr-review-assistants',
    title: 'PR review assistants · agent-toolkit',
    description:
      'Code review is the new bottleneck. Let AI speed up both sides of it, the feedback you receive and the code you review, while you stay in full control.',
    pageTitle: 'PR review assistants',
    heading: 'Let AI speed up both sides of your code reviews',
    casts: ['03-pr-review.cast'],
    links: [`${MEDIUM}/let-ai-speed-up-both-sides-of-your-code-reviews-while-you-stay-in-full-control-3b059506ef39`],
  },
  {
    slug: 'fresh-eyes-review',
    title: 'Fresh eyes review · agent-toolkit',
    description:
      "An AI agent reviewing its own code will tell you everything looks fine, while a fresh session finds the real problems. One command spawns a reviewing session with a clean context: it sees the changes but never the author's reasoning, and catches what the author can't.",
    pageTitle: 'Fresh eyes review',
    heading: 'Let a sub-agent review the code',
    casts: ['04-fresh-eyes.cast'],
    links: [`${MEDIUM}/more-powerful-ai-reviews-with-fresh-eyes-bfad221748c0`],
  },
  {
    slug: 'context-hygiene',
    title: 'Context hygiene · agent-toolkit',
    description:
      "Keep your AI agent's context window sharp: check what auto-loads before you even type, optimize it, clean up your agent's memory and give your project a lean setup.",
    pageTitle: 'Context hygiene skills',
    heading: 'Keep your AI agent&#39;s context window sharp',
    casts: ['05-context-checkup.cast'],
    links: [],
  },
  {
    slug: 'skills-docs-authoring',
    title: 'Skill &amp; doc authoring · agent-toolkit',
    description:
      'Write compact, effective skills and governing docs, and let your agents learn from their own mistakes, so they get smarter over time.',
    pageTitle: 'Skill &amp; doc authoring',
    heading: 'Write compact skills and docs, and let your agents learn from their own mistakes',
    casts: ['06-self-improve.cast'],
    links: [`${MEDIUM}/my-approach-to-agentic-skills-e08dc6c0d1cd`],
  },
  {
    slug: 'talking-to-humans',
    title: 'Talking to humans · agent-toolkit',
    description:
      'Make your AI agents write texts that read as if you typed them, and explanations that are clear on the first read, even for non-native speakers.',
    pageTitle: 'Talking to humans',
    heading: 'Make your agent&#39;s writing natural and easy to read',
    casts: [],
    links: [MOTHERTONGUE_DOC],
  },
  {
    slug: 'productivity',
    title: 'Productivity · agent-toolkit',
    description:
      'Use your agent for more than code: stress-test a plan or an idea, hand your work to a fresh session, and learn a new topic one short lesson at a time.',
    pageTitle: 'Productivity skills',
    heading: 'Brainstorm, hand off and learn',
    casts: [],
    links: [],
  },
];

d('category pages', () => {
  test('every group has a row here', () => {
    expect(categoryPages.map((p) => p.slug)).toEqual(GROUPS.map((g) => g.slug));
  });
});

// vitest runs a skipped describe's body while collecting, so every read stays inside a test
d.each(categoryPages)('$slug page', ({ slug, title, description, pageTitle, heading, casts: pageCasts, links }) => {
  const doc = () => read(`dist/${slug}/index.html`);
  const url = () => `https://eai-org.github.io${baseFrom()}/${slug}/`;
  const group = () => {
    const found = GROUPS.find((g) => g.slug === slug);
    if (!found) throw new Error(`unknown group: ${slug}`);
    return found;
  };

  test('carries its title and meta description', () => {
    expect(doc()).toContain(`<title>${title}</title>`);
    expect(doc()).toContain(`<meta name="description" content="${description}">`);
  });

  test('canonical and og:url point at the page', () => {
    expect(doc()).toContain(`<link rel="canonical" href="${url()}">`);
    expect(doc()).toContain(`<meta property="og:url" content="${url()}">`);
  });

  test('the page title is the only h1', () => {
    const headings = [...doc().matchAll(/<h1[^>]*>([^<]*)<\/h1>/g)].map((m) => m[1]);
    expect(headings).toEqual([pageTitle]);
  });

  test('the header heading is an h2, with no kicker label before it', () => {
    const at = doc().indexOf(`>${heading}</h2>`);
    expect(at).toBeGreaterThan(-1);
    expect(doc().slice(0, at)).not.toMatch(/class="kicker/);
  });

  test('plays only the demo of its leading skill', () => {
    expect(casts(doc())).toEqual(pageCasts);
  });

  test('links every skill of the group to its page, on an element that carries the old anchor', () => {
    const tags = [...doc().matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
    for (const skill of group().skills) {
      const href = `href="${baseFrom()}/skills/${skill}/"`;
      expect(tags.some((tag) => tag.includes(`id="${skill}"`) && tag.includes(href)), skill).toBe(true);
    }
  });

  test('keeps a block or bullet per rule, each with its anchor and its file on GitHub', () => {
    expect((doc().match(/Read the rule/g) ?? []).length).toBe(group().rules.length);
    for (const rule of group().rules) {
      expect(doc(), rule).toContain(`id="${rule}"`);
      expect(doc(), rule).toContain(
        `href="https://github.com/eai-org/agent-toolkit/blob/main/rules/${rule}.md"`,
      );
    }
  });

  test('holds its outside links', () => {
    for (const link of links) expect(doc(), link).toContain(`href="${link}"`);
  });

  test('Keep going holds both siblings and the full catalogue', () => {
    const html = doc();
    const keep = html.slice(html.indexOf('Keep going</div>'));
    const section = keep.slice(0, keep.indexOf('</section>'));
    for (const sibling of siblingsOf(slug)) {
      expect(section, sibling.slug).toContain(`href="${baseFrom()}/${sibling.slug}/"`);
    }
    expect(section).toContain('>Every skill &rarr;</a>');
    expect(section).toContain(`href="${baseFrom()}/skills/"`);
    expect(section).toContain(`href="${baseFrom()}/#whats-inside"`);
  });

  test('has no curly apostrophe', () => {
    expect(doc()).not.toMatch(/[‘’]/);
  });
});

d('task-workflow page', () => {
  const doc = () => read('dist/task-workflow/index.html');

  test('the strip boxes, in order, each link their phase section and the pages of its skills', () => {
    const html = doc();
    const strip = html.slice(html.indexOf('<div class="stage '), html.indexOf('Each phase runs in a fresh'));
    const boxes = strip.split('<div class="stage ').slice(1);
    expect(boxes).toHaveLength(RPAC.length);
    RPAC.forEach(({ phase, skills }, i) => {
      expect(boxes[i], phase).toContain(`href="${baseFrom()}/task-workflow/#${phase}"`);
      const linked = [...boxes[i].matchAll(/href="[^"]*\/skills\/([a-z0-9-]+)\/"/g)].map((m) => m[1]);
      expect(linked, phase).toEqual(skills);
    });
    expect(html).not.toContain('aria-current="step"');
  });

  test('the Refine box of the strip names harden-artifact as the optional check', () => {
    const box = stageBox(doc(), 'refine');
    expect(box).toBeDefined();
    expect(box).toContain('Optional:');
    expect(box).toContain(`href="${baseFrom()}/skills/harden-artifact/"`);
    expect(box).toContain('checks it with fresh eyes');
  });

  test('the phase sections come in order, with Execute the plan inside Act', () => {
    const ORDER = ['ticket', 'refine', 'plan', 'act', 'execute-the-plan', 'consolidate', 'extra', 'plans-directory', 'workflow-band'];
    let pos = -1;
    for (const id of ORDER) {
      const next = doc().indexOf(`<section id="${id}"`);
      expect(next, id).toBeGreaterThan(pos);
      pos = next;
    }
  });

  // the name link of each row, which carries the anchor only on the last section that lists the skill
  const sectionRows = (html: string) => {
    const at = (id: string) => html.indexOf(`<section id="${id}"`);
    return WORKFLOW_SECTIONS.map(({ id }, i) => {
      const end = i + 1 < WORKFLOW_SECTIONS.length ? at(WORKFLOW_SECTIONS[i + 1].id) : at('plans-directory');
      const links = html.slice(at(id), end)
        .matchAll(/<a(?: id="[a-z0-9-]+")? class="text-blue no-underline hover:underline" href="[^"]*\/skills\/([a-z0-9-]+)\/">/g);
      return [id, [...links].map((m) => m[1])] as [string, string[]];
    });
  };

  test('every phase lists the skills of its section between its heading and the next one', () => {
    const rows = sectionRows(doc());
    expect(rows).toEqual(
      WORKFLOW_SECTIONS.map(({ id, skills }) => [id, id === 'consolidate' ? skills.filter((n) => n !== 'self-review') : skills]),
    );
    expect(Object.fromEntries(rows)).toMatchObject({
      refine: ['refine-ticket', 'harden-artifact'],
      plan: ['create-implementation-plan', 'harden-artifact'],
    });
  });

  test('harden-artifact keeps one anchor, on its Plan row', () => {
    const html = doc();
    expect(html.split('id="harden-artifact"')).toHaveLength(2);
    expect(html.indexOf('id="harden-artifact"')).toBeGreaterThan(html.indexOf('<section id="plan"'));
    expect(html.indexOf('id="harden-artifact"')).toBeLessThan(html.indexOf('<section id="act"'));
  });

  test('the phase headings are h2 and the blocks under them h3', () => {
    expect(doc()).toMatch(/<h2[^>]*>Decide how to build it<\/h2>/);
    expect(doc()).toMatch(/<h3[^>]*>Execute the plan<\/h3>/);
    expect(doc()).not.toMatch(/<h2[^>]*>[a-z-]+<\/h2>/);
  });

  test('Consolidate points at self-review and the fresh eyes review page', () => {
    const html = doc();
    const from = html.indexOf('<section id="consolidate"');
    const section = html.slice(from, html.indexOf('<section id="extra"'));
    expect(section).toContain(`href="${baseFrom()}/skills/self-review/"`);
    expect(section).toContain(`href="${baseFrom()}/fresh-eyes-review/"`);
    expect(section).toContain('See the fresh eyes review');
    // keeps old /task-workflow/#fresh-eyes-review links landing
    expect(section).toContain('<p id="fresh-eyes-review"');
  });

  test('the workflow band section follows the last skill row and the rule block, with its plugin and credit links', () => {
    const html = doc();
    const from = html.indexOf('<section id="workflow-band"');
    expect(from).toBeGreaterThan(html.lastIndexOf('<a id="'));
    expect(from).toBeGreaterThan(html.indexOf('<section id="plans-directory"'));
    const section = html.slice(from, html.indexOf('</section>', from));
    expect(section).toContain('Claude Code');
    expect(section).toContain(`href="${PLUGIN_DOC}"`);
    expect(section).toContain('href="https://github.com/DietrichGebert/ponytail"');
    expect(section).toMatch(/role="img"/);
    expect(existsSync('dist/skills/workflow-band')).toBe(false);
  });

  // the toolkit can raise the version on its own, so a mismatch only warns
  test('the workflow band section names the Claude Code version the toolkit README asks for', () => {
    const readme = join(toolkitDir, 'README.md');
    if (!existsSync(readme)) return void console.warn(`no toolkit README at ${readme}`);
    const version = read(readme).match(/Claude Code\s+(\d+\.\d+\.\d+)\s+or later/)?.[1];
    if (!version) return void console.warn('the toolkit README names no "Claude Code <x.y.z> or later"');
    const html = doc();
    const from = html.indexOf('<section id="workflow-band"');
    const section = html.slice(from, html.indexOf('</section>', from));
    if (!section.includes(version)) console.warn(`the workflow band section does not name Claude Code ${version}`);
  });
});

d('talking-to-humans page', () => {
  test('each subsection holds its skill, and the rule blocks follow under one heading', () => {
    const html = read('dist/talking-to-humans/index.html');
    const ORDER = [
      '>Texts that go out under your name</h2>',
      'id="use-conversational-language"',
      '>Explanations that are easy to follow</h2>',
      'use-my-mothertongue-rule.md',
      'id="explain-in-simple-language"',
      '>Rules that apply both skills automatically</h2>',
      '<section id="write-realistic-texts"',
      '<section id="no-nonsense-comments"',
      '<section id="write-simple-explanations"',
    ];
    let pos = -1;
    for (const s of ORDER) {
      const next = html.indexOf(s);
      expect(next, s).toBeGreaterThan(pos);
      pos = next;
    }
  });
});
