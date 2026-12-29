export type Hue = 'green' | 'blue' | 'orange' | 'purple' | 'pink';

export interface Group {
  /** route segment under the site base, e.g. 'task-workflow' */
  slug: string;
  kicker: string;
  hue: Hue;
  title: string;
  /** one-line stand-in for a long title on the compact footer cards */
  short?: string;
  /** one-line card description */
  line: string;
  /** the category's skills, in page order; each has its own page at /skills/<name>/ */
  skills: string[];
  /** names of the page's blocks or bullets that link their rule file on GitHub, in page order */
  rules: string[];
  /** bottom-left of the card, derived from `skills` and `rules` */
  count: string;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export const countLabel = (skills: string[], rules: string[]) =>
  plural(skills.length, 'skill') + (rules.length ? ` + ${plural(rules.length, 'rule')}` : '');

const ENTRIES: Omit<Group, 'count'>[] = [
  {
    slug: 'task-workflow',
    kicker: 'Task workflow',
    hue: 'green',
    title: 'Refine-Plan-Act-Consolidate (RPAC)',
    line: "Take a bug fix or a new feature from ticket to reviewed code in four phases, and catch misunderstandings before any code is written.",
    skills: [
      'fetch-ticket',
      'attach-to-ticket',
      'refine-ticket',
      'create-implementation-plan',
      'harden-artifact',
      'split-plan-tasks',
      'execute-plan-tasks',
      'handover',
      'create-manual-test-instructions',
      'review-ticket',
      'verify-understanding',
      'check-ticket-implementation',
      'ensure-self-contained-doc',
    ],
    rules: ['plans-directory'],
  },
  {
    slug: 'pr-review-assistants',
    kicker: 'PR reviews',
    hue: 'orange',
    title: 'Let AI speed up both sides of your code reviews',
    line: 'Code review is the new bottleneck. Your agent helps you triage the feedback you receive and prepare the reviews you give, while you stay in full control.',
    skills: ['fetch-pr-review', 'refine-pr-review', 'extract-pr-review-rules', 'review-code-assistant', 'maintainer-review'],
    rules: [],
  },
  {
    slug: 'fresh-eyes-review',
    kicker: 'Fresh eyes review',
    hue: 'pink',
    title: 'Make self-reviews more effective',
    line: 'When an agent reviews its own work, it finds little. A sub-agent with a clean context sees the change, never the reasoning behind it, and finds much more.',
    skills: ['fresh-eyes-review', 'self-review'],
    rules: [],
  },
  {
    slug: 'context-hygiene',
    kicker: 'Context & memory',
    hue: 'blue',
    title: 'Keep your context sharp',
    line: "Check what auto-loads into every session before you even type, and optimize it. Clean up your agent's memory and give your project a lean setup for AI agents.",
    skills: ['context-checkup', 'memory-doctor', 'agentify-project'],
    rules: [],
  },
  {
    slug: 'skills-docs-authoring',
    kicker: 'Skill & doc authoring',
    hue: 'purple',
    title: 'Get the best out of your AI agents',
    line: 'Write compact, effective skills and governing docs such as AGENTS.md, and let your agents learn from their own mistakes, so they get smarter over time.',
    skills: ['compact-docs-writer', 'compact-skill-creator', 'self-improve'],
    rules: [
      'compact-governing-docs',
      'read-other-repos-governing-docs',
      'self-contained-docs',
      'self-improve-on-correction',
    ],
  },
  {
    slug: 'talking-to-humans',
    kicker: 'Talking to humans',
    hue: 'blue',
    title: 'Make your agent write like a human',
    line: 'Your agent drafts PR comments and commit messages that read as if you typed them, and gives explanations you understand on the first read.',
    skills: ['use-conversational-language', 'explain-in-simple-language'],
    rules: ['write-realistic-texts', 'no-nonsense-comments', 'write-simple-explanations'],
  },
  {
    slug: 'productivity',
    kicker: 'Productivity',
    hue: 'orange',
    title: 'Use your agent for more than code',
    line: 'Stress-test a plan or an idea question by question, continue your work in a fresh session with a single prompt, and study a new topic in short lessons.',
    skills: ['grill-me', 'prepare-prompt', 'generate-lessons'],
    rules: [],
  },
];

export const GROUPS: Group[] = ENTRIES.map((g) => ({ ...g, count: countLabel(g.skills, g.rules) }));

/** the next two groups in GROUPS order, wrapping past the end */
export function siblingsOf(slug: string): Group[] {
  const i = GROUPS.findIndex((g) => g.slug === slug);
  if (i < 0) throw new Error(`unknown group: ${slug}`);
  return [GROUPS[(i + 1) % GROUPS.length], GROUPS[(i + 2) % GROUPS.length]];
}

/** the title over the toolkit skills that no group lists, in the sidebar and on /skills/ */
export const MISCELLANEOUS = 'Miscellaneous';

/** the given skill names that no group lists, in the order given */
export function unplacedSkills(toolkitSkills: string[]): string[] {
  const placed = new Set(GROUPS.flatMap((g) => g.skills));
  return toolkitSkills.filter((name) => !placed.has(name));
}
