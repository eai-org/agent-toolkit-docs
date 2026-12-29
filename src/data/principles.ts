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
    line: 'Each skill does one job, and loads only the instructions that job needs.',
    article: {
      label: 'why',
      title: "Keep your AI agent's context window sharp",
      href: `${MEDIUM}/keep-your-ai-agents-context-window-sharp-7255d83a8949`,
    },
    skills: ['context-checkup', 'memory-doctor', 'compact-skill-creator', 'compact-docs-writer'],
    text: [
      'The context window holds everything your agent works with in a session: its instructions, your messages, the files it reads. It fills up as you work. The agent reasons best in the first part of the window, and its answers get worse well before the window is full.',
      "Much of that first part is often used up before you even type: governing docs like AGENTS.md, skill descriptions, MCP server instructions and your agent's memory all load at startup.",
      'So every skill in the toolkit does one job, and loads only the instructions that job needs.',
      "The toolkit also helps you apply this idea to your own setup. /context-checkup checks what auto-loads into every session and suggests how to optimize it. /memory-doctor moves the notes your agent saved in its memory to a place you control, such as your project's docs, or archives them. /compact-skill-creator and /compact-docs-writer keep your own skills and governing docs short, without losing any of their rules.",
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
      '/refine-ticket saves the requirements in REQUIREMENTS.md, and /create-implementation-plan turns them into PLAN.md. A fresh session writes the code from that plan, and /handover then writes your PR description into HANDOVER.md. Before you build on the requirements or the plan, /harden-artifact can check them in a fresh session.',
      'Your decisions are saved in these files, separately from the code. If the implementation goes wrong, you can throw the code away, adjust PLAN.md and start again from there.',
      'The same idea helps whenever you want to continue in a new session. /prepare-prompt writes the prompt that hands your work to that session, and /ensure-self-contained-doc makes sure a document holds everything a fresh session needs.',
    ],
  },
  {
    name: 'Human in the loop',
    line: 'The agent recommends, you decide. It explains each choice in plain words and waits for your go-ahead.',
    skills: ['explain-in-simple-language', 'refine-pr-review', 'maintainer-review', 'self-improve'],
    text: [
      "The agent recommends, and you decide. By default, a skill shows you the change before it edits a governing doc like AGENTS.md, your agent's memory or another skill, and waits for your go-ahead. /self-improve, for example, shows every edit to a skill or doc as a diff, and applies it only when you approve.",
      'You can only decide on what you understand, so the skills use /explain-in-simple-language to make their questions and explanations clear on the first read.',
      "Code reviews work the same way. /refine-pr-review goes through the feedback on your PR with you, comment by comment, and you make the call on each one. /maintainer-review reviews someone else's PR, and posts nothing without your go-ahead.",
    ],
  },
  {
    name: 'Never guess',
    line: 'The agent reads the existing code first and asks you when in doubt.',
    skills: ['refine-ticket', 'create-implementation-plan'],
    text: [
      'When something is unclear, the agent first looks for the answer in the code. When only you can decide, it asks you, one question at a time, each with a recommended answer.',
      '/refine-ticket and /create-implementation-plan both work this way: they read the code first, settle the open decisions with you, and only then save the requirements or the plan. So you can catch a wrong assumption in REQUIREMENTS.md, before any code is written.',
    ],
  },
  {
    name: 'Agents learn from their own mistakes',
    line: 'When you correct your agent or accept a review comment, it offers to save the lesson in your skills or docs, so the next session does not repeat the mistake.',
    article: {
      label: 'more',
      title: 'My approach to agentic skills',
      href: `${MEDIUM}/my-approach-to-agentic-skills-e08dc6c0d1cd`,
    },
    skills: ['self-improve', 'extract-pr-review-rules', 'refine-pr-review', 'self-review'],
    text: [
      'When you correct your agent, the lesson lasts only until the session ends. The next session makes the same mistake again, unless the lesson is saved in a file the agent reads.',
      '/self-improve finds the skill, rule or doc behind the mistake and proposes a compact edit that would have prevented it. Nothing changes until you approve the edit.',
      'Your agent can learn from code reviews too. /refine-pr-review and /self-review offer to save the lesson behind a finding you accepted, and /extract-pr-review-rules collects the conventions your reviewers enforce in their PR comments.',
      "The lessons go into files your team controls, such as project docs, skills and rules. So one person's correction improves the agent for the whole team.",
    ],
  },
  {
    name: 'Versatile by design',
    line: 'Any project, any stack, team or solo.',
    skills: ['fetch-ticket', 'fetch-pr-review', 'agentify-project', 'use-conversational-language'],
    text: [
      'The toolkit was built while working across projects and teams with different tech stacks, ticket trackers and levels of AI adoption. A tool that works in only one of them is useless in the others, so the skills are built to work in any project and with any agent.',
      'The same skill works with different products. /fetch-ticket downloads a ticket from Jira, GitHub, Azure DevOps or a similar tracker, and /fetch-pr-review collects the comments on your pull request in the same way. /agentify-project sets up a project for whichever agents your team uses.',
      'The toolkit works for a team as well as for one person. With /use-conversational-language, the PR comments and commit messages your agent drafts read as if you typed them, which matters in a team where not everyone works with AI.',
    ],
  },
];
