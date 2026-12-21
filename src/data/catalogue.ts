import { createHash } from 'node:crypto';

export const CATALOGUE_TITLE = 'Skills and rules';

export const CATALOGUE_DESCRIPTION =
  'Every skill and rule in agent-toolkit on one page, grouped the way the site groups them. Each skill links to its own page and to its source on GitHub.';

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
    line: 'gives a project a lean, agent-neutral setup: a short AGENTS.md index, shared skills and the right gitignore entries, and you can run it again as an audit',
    meta: 'gives a project a lean, agent-neutral setup and re-runs as an audit',
    desc: '552e2ad9',
  },
  'attach-to-ticket': {
    line: 'saves a screenshot or file you paste, or one you give by path or link, next to the ticket file and references it there, for example an attachment that /fetch-ticket could not download',
    meta: 'saves a screenshot or file you paste next to the ticket file and references it there',
    desc: '1dadadb0',
  },
  'check-ticket-implementation': {
    line: 'checks how much of a ticket is already built, marking each requirement done, partial, not done or not verifiable in a TICKET-STATUS.md',
    meta: 'checks how much of a ticket is already built and marks each requirement in a TICKET-STATUS.md',
    desc: 'beaf3bc7',
  },
  'compact-docs-writer': {
    line: 'writes or rewrites a doc to carry every rule and intent in the least text possible',
    desc: '47b1b5df',
  },
  'compact-skill-creator': {
    line: 'creates or edits skills, keeping them lean and effective',
    desc: 'af377441',
  },
  'context-checkup': {
    line: 'audits what auto-loads into a session before you type and suggests what to trim',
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
    line: 'makes sure a document you wrote for a fresh session stands on its own: a sub-agent with a clean context plans the work from it, and the session that wrote it fills the gaps it reports',
    meta: 'makes sure a document you wrote for a fresh session stands on its own',
    desc: '75378cf1',
  },
  'execute-plan-tasks': {
    line: "runs one task of the PLAN.md checklist, then stops: it implements the task, runs your project's checks and ticks it off, so you review every task before the next one starts",
    meta: 'runs one task of the PLAN.md checklist, then stops so you can review it',
    desc: '41913d7e',
  },
  'explain-in-simple-language': {
    line: 'rewords answers, recaps and questions to you, and documents a teammate reads, so they are understood on the first read',
    meta: 'rewords answers, recaps and documents so they are understood on the first read',
    desc: 'c5ee6174',
  },
  'extract-pr-review-rules': {
    line: "collects the conventions your reviewers enforce from the review comments of a repo's PRs, goes through them with you and saves the ones you keep in your project's docs with /self-improve",
    meta: 'collects the conventions your reviewers enforce from PR comments and saves the ones you keep',
    desc: '87b58149',
  },
  'fetch-pr-review': {
    line: 'collects the comments reviewers left on your PR into a PR-REVIEW.md, ready to address or push back on',
    desc: '6bfa501d',
  },
  'fetch-ticket': {
    line: 'downloads a ticket from Jira, GitHub, Azure DevOps or similar into a self-contained TICKET.md, with its attachments and a list of the tickets it links',
    meta: 'downloads a ticket from Jira, GitHub, Azure DevOps or similar',
    desc: 'db3fb687',
  },
  'fresh-eyes-review': {
    line: 'a sub-agent with a clean context reviews a changeset and reports back what the session that wrote it misses',
    meta: 'has a sub-agent with a clean context review a changeset and report back what the session that wrote it misses',
    desc: '1c3da5a6',
  },
  'generate-lessons': {
    line: 'teaches you a skill or concept over many sessions: short HTML lessons in simple language, with diagrams and a quiz, in a workspace that keeps your goal and what you learned',
    meta: 'teaches you a skill or concept over many sessions with short HTML lessons in simple language',
    desc: 'd5d04a67',
  },
  'grill-me': {
    line: 'interviews you about any plan, design or idea, one question at a time, each with a recommended answer, until every open point is settled',
    meta: 'interviews you about any plan, design or idea, one question at a time, until every open point is settled',
    desc: '12b460c9',
  },
  handover: {
    line: 'packages a finished change as a PR description ready to paste: what it does and why, the decisions worth knowing, where to look',
    meta: 'packages a finished change as a PR description ready to paste',
    desc: 'bbba69ab',
  },
  'harden-artifact': {
    line: 'checks a REQUIREMENTS.md or PLAN.md against the ticket, the code and the related tickets in a fresh session, and you decide each finding that survives',
    meta: 'checks a REQUIREMENTS.md or PLAN.md against the ticket and the code in a fresh session',
    desc: '5ff96054',
  },
  'maintainer-review': {
    line: "reviews someone else's PR as the maintainer deciding whether it merges: every comment checked, every claim verified, nothing posted without your go-ahead",
    meta: "reviews someone else's PR as the maintainer deciding whether it merges",
    desc: 'b104e8fb',
  },
  'memory-doctor': {
    line: 'cleans up the memory your agent keeps accumulating on its own, moving each entry to a place you control or archiving it',
    meta: "cleans up your agent's memory, moving each entry to a place you control or archiving it",
    desc: '6cc72b97',
  },
  'prepare-prompt': {
    line: "writes the prompt that hands this session's work to a fresh session, with only what that session can't find on its own",
    meta: "writes the prompt that hands this session's work to a fresh session",
    desc: 'fb848a99',
  },
  'refine-pr-review': {
    line: 'goes through a fetched review with you, comment by comment, drafting the replies and turning the accepted changes into a REQUIREMENTS.md',
    meta: 'goes through a fetched review with you, comment by comment, drafting the replies',
    desc: '10198337',
  },
  'refine-ticket': {
    line: 'defines the WHAT: checks the ticket, or a raw idea, against the codebase, settles the open decisions with you and saves a REQUIREMENTS.md',
    meta: 'checks a ticket or a raw idea against the code, settles the open decisions with you and saves a REQUIREMENTS.md',
    desc: 'cbb23048',
  },
  'review-code-assistant': {
    line: 'prepares your review of a PR or branch: concise comments with file and line, nothing posted',
    desc: '1215fe0d',
  },
  'review-ticket': {
    line: 'triages a ticket or a ticket set before anyone picks it up: a verdict, a feature walkthrough and the questions worth raising, saved in a TICKET-REVIEW.md',
    meta: 'triages a ticket or a ticket set before anyone picks it up and saves the questions worth raising',
    desc: '8e0615be',
  },
  'run-nx-checks': {
    line: 'formats, lints, type-checks, tests and builds the projects your change affects, fixes the failures that need no decision from you and reports the rest. Not on Nx? Leave it out with',
    meta: 'formats, lints, type-checks, tests and builds the Nx projects your change affects and fixes the clear-cut failures',
    code: './install.sh --exclude run-nx-checks',
    chip: 'Nx workspaces only',
    desc: '95ed2395',
  },
  'self-improve': {
    line: "captures a lesson into the skill, doc or check that should have prevented a mistake, so it doesn't happen again",
    desc: '0b363068',
  },
  'self-review': {
    line: 'checks your branch before you ask anyone to review it: a sub-agent with a clean context reviews it the way a maintainer would, you go through each finding, and a short SELF-REVIEW.md goes into the PR',
    meta: 'checks your branch before you ask anyone to review it, with a sub-agent that has a clean context',
    desc: 'd1a2c1d9',
  },
  'split-plan-tasks': {
    line: 'breaks the plan into small tasks you can review and commit on their own, in groups that each make one PR, added to the end of PLAN.md as a checklist once you approve',
    meta: 'breaks the plan into small tasks you can review and commit on their own, grouped into PRs',
    desc: '4140455c',
  },
  'use-conversational-language': {
    line: 'the voice for texts that should read as if a person typed them: PR comments, replies, commit messages, code comments',
    meta: 'gives your agent the voice for texts that should read as if a person typed them, like PR comments',
    desc: '52f28dc4',
  },
  'verify-understanding': {
    line: 'a teach-back chat over a TICKET-REVIEW.md: you explain the feature in your own words, the agent probes and corrects',
    meta: 'runs a teach-back chat over a TICKET-REVIEW.md: you explain the feature, the agent probes and corrects',
    desc: '8870a683',
  },

  'compact-governing-docs': {
    line: 'every edit to a skill or governing doc goes through /compact-skill-creator or /compact-docs-writer first',
    desc: '37e708a6',
  },
  'git-read-only-by-default': {
    line: 'no commits, pushes or resets unless you asked for them',
    desc: 'bf7cffec',
  },
  'no-ai-attribution': {
    line: 'your work stays yours: no AI co-author, no session link, no "generated with" footer',
    desc: 'b08a98a7',
  },
  'no-nonsense-comments': {
    line: 'only comments a future reader with zero context still needs',
    desc: '30093080',
  },
  'plans-directory': {
    line: "where planning documents go: one folder per task in the project's planning directory, .agents/plans/ by default",
    desc: 'ec14147b',
  },
  'read-other-repos-governing-docs': {
    line: "before the agent edits another repo, it reads and follows that repo's AGENTS.md or CLAUDE.md, since those load on their own only in the project you're working in",
    desc: '30bb8c0f',
  },
  'self-contained-docs': {
    line: 'planning docs, and prompts that hand work to a fresh session, carry everything that session needs and nothing more',
    desc: 'e1968fdc',
  },
  'self-improve-on-correction': {
    line: 'when you correct the agent on something a doc governs, it offers to capture the lesson with /self-improve',
    desc: 'd5f80899',
  },
  'write-realistic-texts': {
    line: 'texts other people read get the conversational voice, and you see the wording before anything is posted',
    desc: 'e893393b',
  },
  'write-simple-explanations': {
    line: 'applies explain-in-simple-language whenever the agent asks you something, explains, recaps or writes a document a person reads',
    desc: '608adadc',
  },
};

/** the copy-paste rule doc, which is not a file under rules/ */
export const SNIPPET = {
  name: 'use-my-mothertongue',
  path: 'docs/use-my-mothertongue-rule.md',
  line: 'a copy-paste snippet, not a file: your agent talks to you in your own language, while everything it writes into the project stays in English',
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
