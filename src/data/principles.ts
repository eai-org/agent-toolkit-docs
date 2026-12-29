export interface Principle {
  name: string;
  /** the short version, shown on the homepage */
  line: string;
  /** `label` is the link text on the homepage, `title` the article's own title */
  article?: { label: string; title: string; href: string };
  /** the skills that apply the idea, shown as links on /core-principles/ */
  skills: string[];
  /** the long version for /core-principles/, one string per paragraph; skill names become links */
  text: string[];
}

const MEDIUM = 'https://medium.com/engineering-in-the-age-of-ai';

export const PRINCIPLES: Principle[] = [
  {
    name: 'Keep the context window sharp',
    line: 'Single-purpose skills: each loads only what its task needs.',
    article: {
      label: 'why',
      title: "Keep your AI agent's context window sharp",
      href: `${MEDIUM}/keep-your-ai-agents-context-window-sharp-7255d83a8949`,
    },
    skills: ['context-checkup', 'memory-doctor', 'compact-skill-creator', 'compact-docs-writer'],
    text: [
      "An agent reasons best in the first part of its context window, and its answers get worse well before the window is full. Much of that first part is often used up before you even type: governing docs like AGENTS.md, skill descriptions, MCP server instructions and auto-loaded memory all load at startup.",
      'So every skill in the toolkit does one job, and loads only the instructions that job needs. /compact-skill-creator and /compact-docs-writer keep your own skills and governing docs just as compact. /context-checkup checks what auto-loads into every session and suggests how to optimize it. /memory-doctor moves what your agent saved in its memory to a place you control, or archives it.',
    ],
  },
  {
    name: 'Offload to files, pick up fresh',
    line: 'Agents lose focus in long sessions, so each phase of a task saves its result to a file that a fresh session can pick up or check.',
    article: {
      label: 'how',
      title: 'The Refine-Plan-Act-Consolidate pattern for agentic engineering',
      href: `${MEDIUM}/the-refine-plan-act-pattern-for-agentic-ai-coding-59ee013e4427`,
    },
    skills: [
      'refine-ticket',
      'create-implementation-plan',
      'handover',
      'harden-artifact',
      'prepare-prompt',
      'ensure-self-contained-doc',
    ],
    text: [
      'The longer a session runs, the more the agent loses focus. So the toolkit splits a task into phases. Each phase saves its result to a Markdown file, and a fresh session picks that file up with a clean context.',
      '/refine-ticket saves the requirements in REQUIREMENTS.md, /create-implementation-plan turns them into PLAN.md, and /handover writes your PR description into HANDOVER.md. Before the next phase starts, /harden-artifact can check the requirements or the plan in a fresh session.',
      'The same idea works outside the task workflow. /prepare-prompt writes the prompt that hands your work to a new session, and /ensure-self-contained-doc makes sure a document holds everything a fresh session needs.',
      'The thinking is saved separately from the code. If the implementation goes wrong, you throw it away and restart from PLAN.md, which you can adjust first.',
    ],
  },
  {
    name: 'Human in the loop',
    line: 'The agent recommends, you decide. It explains each choice in plain words and waits for your go-ahead.',
    skills: ['explain-in-simple-language', 'refine-pr-review', 'maintainer-review', 'self-improve'],
    text: [
      'The agent recommends, and you decide. A skill that changes something, such as your docs, your memory or another skill, shows you the change first and waits for your go-ahead.',
      'You can only decide on what you understand. So the skills word their questions and explanations with /explain-in-simple-language, to be clear on the first read.',
      'Code reviews work the same way. /refine-pr-review goes through the feedback on your PR with you, comment by comment, and you make the call on each one. /maintainer-review posts nothing without your go-ahead. /self-improve shows every edit to a skill or doc as a diff, and applies it only when you approve.',
    ],
  },
  {
    name: 'Never guess',
    line: 'The agent reads the existing code first and asks you when in doubt.',
    skills: ['grill-me', 'refine-ticket', 'create-implementation-plan'],
    text: [
      'When something is unclear, the agent never guesses. What the code can answer, the agent looks up in the code. What only you can decide, it asks you, one question at a time, each with a recommended answer.',
      '/refine-ticket and /create-implementation-plan both work this way: they read the code first, settle the open decisions with you, and only then save the requirements or the plan. This way you catch a wrong assumption in REQUIREMENTS.md, before any code is written.',
      '/grill-me brings the same interview to any plan, design or idea of yours.',
    ],
  },
  {
    name: 'Agents learn from their own mistakes',
    line: 'With your approval, corrections and accepted review findings become lasting lessons in your skills and docs.',
    article: {
      label: 'more',
      title: 'My approach to agentic skills',
      href: `${MEDIUM}/my-approach-to-agentic-skills-e08dc6c0d1cd`,
    },
    skills: ['self-improve', 'extract-pr-review-rules', 'refine-pr-review', 'self-review'],
    text: [
      'When you correct your agent, the lesson lasts only until the session ends. The next session makes the same mistake again, unless the lesson is saved in a file the agent reads.',
      '/self-improve finds the skill, rule or doc behind the mistake and proposes a compact edit that would have prevented it. Nothing changes until you approve the edit.',
      'Review findings become lessons the same way. /refine-pr-review and /self-review offer to save the lesson behind a finding you accepted, and /extract-pr-review-rules collects the conventions your reviewers enforce in their PR comments.',
      "The lessons go into files your team controls, such as project docs, skills and rules. So one person's correction improves the agent for the whole team.",
    ],
  },
  {
    name: 'Versatile by design',
    line: 'Any project, any stack, team or solo.',
    skills: ['fetch-ticket', 'fetch-pr-review', 'agentify-project', 'use-conversational-language'],
    text: [
      'The toolkit was built while working across projects and teams with different tech stacks, ticket trackers and levels of AI adoption. A tool that works in only one of them is useless in the others, so every skill has to work in any project and with any agent.',
      'No skill is tied to one product. /fetch-ticket downloads a ticket from Jira, GitHub, Azure DevOps or a similar tracker, and /fetch-pr-review collects the comments on your pull request in the same way. /agentify-project sets up a project for whichever agents your team uses.',
      'It works for a team as well as for one person. With /use-conversational-language, the PR comments and commit messages your agent drafts read as if you typed them, which matters in a team where not everyone works with AI.',
    ],
  },
];
