import { createHash } from 'node:crypto';

export const CATALOGUE_TITLE = 'All skills';

export const CATALOGUE_DESCRIPTION =
  'Every skill in agent-toolkit on one page, each with a short description, a link to its own page and its source on GitHub.';

export interface CatalogueLine {
  /** the row text: a lowercase fragment with no trailing period */
  line: string;
  /** fingerprint of the description the line was written against; a mismatch only warns */
  desc: string;
  /** optional tag shown beside the name */
  chip?: string;
  /** optional command shown in inline code at the end of the line */
  code?: string;
  /** ends "<name> is an agent-toolkit skill that ..." where `line` does not, or runs past 160 characters */
  meta?: string;
}

/** skills first, then rules */
export const CATALOGUE_LINES: Record<string, CatalogueLine> = {
  'agentify-project': {
    line: 'gets your project ready for AI agents, whichever ones your team uses: it sets up a short AGENTS.md and shared skills, and can audit the setup at any time',
    meta: 'gets your project ready for AI agents, with one lean setup the whole team can share',
    desc: '552e2ad9',
  },
  'attach-to-ticket': {
    line: 'adds a screenshot or another file to a fetched TICKET.md, for example an attachment that /fetch-ticket could not download',
    meta: 'saves a screenshot or file next to a fetched TICKET.md and references it there',
    desc: '1dadadb0',
  },
  'check-ticket-implementation': {
    line: 'checks how much of a ticket is already built, marking each requirement done, partial, not done or not verifiable in a TICKET-STATUS.md',
    meta: 'checks how much of a ticket is already built and marks each requirement in a TICKET-STATUS.md',
    desc: 'beaf3bc7',
  },
  'compact-docs-writer': {
    line: 'writes or rewrites a doc in as few words as possible, without losing any rule or intent',
    desc: '47b1b5df',
  },
  'compact-skill-creator': {
    line: 'creates or edits skills, keeping them lean and effective',
    desc: 'af377441',
  },
  'context-checkup': {
    line: 'checks what auto-loads into your context window before you even type, and suggests what to cut, always in a way you can undo',
    meta: 'checks what auto-loads into your context window before you even type, and suggests what to cut',
    desc: '02d5d186',
  },
  'create-implementation-plan': {
    line: 'defines the HOW: settles the technical decisions with you and writes a PLAN.md a fresh session can execute',
    meta: 'settles the technical decisions with you and writes a PLAN.md a fresh session can execute',
    desc: '654568d8',
  },
  'create-manual-test-instructions': {
    line: 'turns a ticket, its requirements or a code change into a MANUAL-TEST.md that someone who did not write the change can follow',
    meta: 'turns a ticket, its requirements or a code change into a MANUAL-TEST.md a tester can follow',
    desc: 'bac11ee0',
  },
  'ensure-self-contained-doc': {
    line: 'checks that a document written in your current session holds everything a fresh session needs to work from it, and fills in what is missing',
    meta: 'makes sure a document holds everything a fresh session needs to work from it',
    desc: '75378cf1',
  },
  'execute-plan-tasks': {
    line: "implements one task of the PLAN.md checklist, runs your project's checks, ticks the task off and stops, so you can review and correct each change before the next task starts",
    meta: 'implements one task of the PLAN.md checklist, then stops so you can review and correct the change',
    desc: '41913d7e',
  },
  'explain-in-simple-language': {
    line: 'makes your agent explain things in plain words, so its answers, questions and documents are clear on the first read',
    meta: 'makes your agent explain things in plain words, so you understand them on the first read',
    desc: 'c5ee6174',
  },
  'extract-pr-review-rules': {
    line: "lets your agent learn from your reviewers: it collects the conventions they enforce in PR comments and adds the ones you approve to your project's docs",
    meta: 'collects the conventions reviewers enforce in PR comments and adds the ones you approve to your docs',
    desc: '87b58149',
  },
  'fetch-pr-review': {
    line: 'collects the comments reviewers left on your PR into a PR-REVIEW.md, ready to triage with /refine-pr-review',
    desc: '6bfa501d',
  },
  'fetch-ticket': {
    line: 'downloads a ticket from Jira, GitHub, Azure DevOps or similar into a self-contained TICKET.md, with its attachments and a list of linked tickets',
    meta: 'downloads a ticket from Jira, GitHub, Azure DevOps or similar into a local TICKET.md, with its attachments',
    desc: 'db3fb687',
  },
  'fresh-eyes-review': {
    line: 'a sub-agent with a clean context reviews a change and catches what the session that wrote it misses',
    meta: 'has a sub-agent with a clean context review a change and catch what the session that wrote it misses',
    desc: '1c3da5a6',
  },
  'generate-lessons': {
    line: 'teaches you a new topic over many sessions: short HTML lessons in simple language, with diagrams and quizzes, each building on what you already learned',
    meta: 'teaches you a new topic over many sessions with short HTML lessons in simple language',
    desc: 'd5d04a67',
  },
  'grill-me': {
    line: 'interviews you about any plan, design or idea, one question at a time, each with a recommended answer, until every open point is settled',
    meta: 'interviews you about any plan, design or idea, one question at a time, until every open point is settled',
    desc: '12b460c9',
  },
  handover: {
    line: 'writes the PR description for a finished change, ready to paste: what the change does and why, the decisions behind it and where the reviewer should look',
    meta: 'writes the PR description for a finished change, so reviewers get the decisions behind the diff',
    desc: 'bbba69ab',
  },
  'harden-artifact': {
    line: 'checks a REQUIREMENTS.md or PLAN.md against the ticket and the code in a fresh session, and you decide what to do with each problem it finds',
    meta: 'checks a REQUIREMENTS.md or PLAN.md against the ticket and the code in a fresh session',
    desc: '5ff96054',
  },
  'maintainer-review': {
    line: "helps you decide whether to merge someone else's PR: it reviews the code, checks every comment on the PR and posts nothing without your go-ahead",
    meta: "helps you decide whether to merge someone else's PR, and posts nothing without your go-ahead",
    desc: 'b104e8fb',
  },
  'memory-doctor': {
    line: 'cleans up the memory your agent keeps accumulating on its own, moving each entry to a place you control or archiving it',
    meta: "cleans up your agent's memory, moving each entry to a place you control or archiving it",
    desc: '6cc72b97',
  },
  'prepare-prompt': {
    line: "writes the prompt you paste into a fresh session to hand your work over, with only what that session can't find on its own",
    meta: 'writes the prompt you paste into a fresh session to hand your work over',
    desc: 'fb848a99',
  },
  'refine-pr-review': {
    line: 'triages the feedback on your PR with you, comment by comment, drafting the replies and turning the accepted changes into a REQUIREMENTS.md',
    meta: 'triages the feedback on your PR with you, comment by comment, drafting the replies',
    desc: '10198337',
  },
  'refine-ticket': {
    line: 'defines the WHAT: checks the ticket, or a raw idea, against the codebase, settles the open decisions with you and saves a REQUIREMENTS.md',
    meta: 'checks a ticket or a raw idea against the code, settles the open decisions with you and saves a REQUIREMENTS.md',
    desc: 'cbb23048',
  },
  'review-code-assistant': {
    line: 'drafts comments for your review of a PR or branch, each with file, line and evidence, and never posts them',
    desc: '1215fe0d',
  },
  'review-ticket': {
    line: 'tells you whether a ticket or a set of related tickets is ready to be picked up, and saves a TICKET-REVIEW.md with a walkthrough of the feature and the questions worth raising',
    meta: 'tells you whether a ticket is ready to be picked up and lists the questions worth raising',
    desc: '8e0615be',
  },
  'run-nx-checks': {
    line: "formats, lints, type-checks, tests and builds the projects your change affects, fixes the failures that need no decision from you and reports the rest. If your repo doesn't use Nx, leave the skill out with",
    meta: 'formats, lints, type-checks, tests and builds the Nx projects your change affects and fixes the clear-cut failures',
    code: './install.sh --exclude run-nx-checks',
    chip: 'Nx workspaces only',
    desc: '95ed2395',
  },
  'self-improve': {
    line: 'makes your agents learn from their own mistakes, saving each lesson in the skill, doc or check where it belongs',
    desc: '0b363068',
  },
  'self-review': {
    line: 'gets your branch merge-ready before you ask for a review: a sub-agent with a clean context reviews it the way a maintainer would, then you decide what to do with each finding and get a short SELF-REVIEW.md to paste into the PR',
    meta: 'gets your branch merge-ready before you ask for a review: a sub-agent with a clean context reviews it first',
    desc: 'd1a2c1d9',
  },
  'split-plan-tasks': {
    line: 'breaks a PLAN.md into small tasks you can review and commit on their own, grouped into PRs, and adds them to the plan as a checklist once you approve',
    meta: 'breaks an implementation plan into small tasks you can review and commit on their own, grouped into PRs',
    desc: '4140455c',
  },
  'use-conversational-language': {
    line: 'gives your agent a human voice for PR comments, chat replies, commit messages and code comments, so they read as if you typed them',
    meta: 'gives your agent a human voice, so PR comments and commit messages read as if you typed them',
    desc: '52f28dc4',
  },
  'verify-understanding': {
    line: 'checks that you understand a feature before you build it: you explain it in your own words, and the agent asks questions and corrects you, based on the TICKET-REVIEW.md that /review-ticket wrote',
    meta: 'has you explain a feature in your own words and corrects you before you build it',
    desc: '8870a683',
  },

  'compact-governing-docs': {
    line: 'the agent always uses /compact-skill-creator to write or edit a skill, and /compact-docs-writer for a governing doc like AGENTS.md, so both stay compact',
    desc: '37e708a6',
  },
  'git-read-only-by-default': {
    line: 'no commits, pushes or resets unless you explicitly ask for them',
    desc: 'bf7cffec',
  },
  'no-ai-attribution': {
    line: 'no AI co-author, session link or "generated with" footer in your commits and pull requests',
    desc: 'b08a98a7',
  },
  'no-nonsense-comments': {
    line: 'only the code comments a future reader needs, none that restate the code or mention your session',
    desc: '30093080',
  },
  'plans-directory': {
    line: "every session saves its planning documents to the same place: one folder per task in the project's planning directory, .agents/plans/ by default",
    desc: 'ec14147b',
  },
  'read-other-repos-governing-docs': {
    line: "before the agent edits another repo, it reads and follows that repo's AGENTS.md or CLAUDE.md, since those load on their own only in the project you're working in",
    desc: '30bb8c0f',
  },
  'self-contained-docs': {
    line: 'planning docs and prompts written for a fresh session carry everything that session needs and nothing more',
    desc: 'e1968fdc',
  },
  'self-improve-on-correction': {
    line: 'when you correct the agent on something a skill or governing doc covers, it offers to capture the lesson with /self-improve',
    desc: 'd5f80899',
  },
  'write-realistic-texts': {
    line: 'applies /use-conversational-language to texts that should read as if you typed them, like PR comments and commit messages, and shows you the wording before anything is posted',
    desc: 'a9477105',
  },
  'write-simple-explanations': {
    line: 'applies /explain-in-simple-language whenever the agent asks you a question, explains something, gives you a recap or writes a document people read, like a ticket review or test steps',
    desc: '608adadc',
  },
};

/** the copy-paste rule doc, which is not a file under rules/ */
export const SNIPPET = {
  name: 'use-my-mothertongue',
  path: 'docs/use-my-mothertongue-rule.md',
  line: 'a rule you install by hand: copy it, fill in your language, and your agent talks to you in that language, while everything it writes into the project stays in English',
};

export const fingerprint = (description: string) =>
  createHash('sha1').update(description).digest('hex').slice(0, 8);

export function sanitizeDescription(d: string): string {
  return d
    .replace(/\s*Invoke manually only\.\s*/g, ' ')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/[‘’]/g, "'")
    .trim();
}

export const catalogueLine = (name: string, description: string) =>
  CATALOGUE_LINES[name]?.line ?? sanitizeDescription(description);

/** a skill page's meta description, one full sentence that starts with the name */
export function skillDescription(name: string, description: string): string {
  const entry = CATALOGUE_LINES[name];
  if (entry) return `${name} is an agent-toolkit skill that ${entry.meta ?? entry.line}.`;
  const first = sanitizeDescription(description).split(/(?<=[.!?])\s+(?=[A-Z])/)[0].replace(/[.!?]$/, '');
  const lower = /^.[A-Z]/.test(first) ? first : first[0].toLowerCase() + first.slice(1);
  return `${name} is an agent-toolkit skill: ${lower}.`;
}
