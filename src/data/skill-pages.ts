export interface SkillDemo {
  cast: string;
  cols: number;
  rows: number;
  label: string;
}

export interface SkillPageLink {
  /** a full URL, or a path under the site base when `internal` */
  href: string;
  label: string;
  internal?: boolean;
}

export interface SkillPage {
  demo?: SkillDemo;
  /** shown after "Read the SKILL.md" */
  links?: SkillPageLink[];
}

const MEDIUM = 'https://medium.com/engineering-in-the-age-of-ai';
const MATT_POCOCK_SKILLS = { href: 'https://github.com/mattpocock/skills', label: 'See the original by Matt Pocock' };

/** what a skill page shows beside its text in `src/components/skills/<name>.astro` */
export const SKILL_PAGES: Record<string, SkillPage> = {
  'fetch-ticket': {
    demo: { cast: '08-fetch-ticket', cols: 72, rows: 9, label: 'fetch-ticket downloading a ticket into a self-contained file' },
  },
  'attach-to-ticket': {
    demo: { cast: '27-attach-to-ticket', cols: 72, rows: 16, label: 'attach-to-ticket captioning a pasted screenshot and adding it to the ticket file' },
  },
  'refine-ticket': {
    demo: { cast: '02-refine-ticket', cols: 72, rows: 13, label: 'refine-ticket asking a question with a recommended answer' },
  },
  'create-implementation-plan': {
    demo: { cast: '09-create-plan', cols: 72, rows: 13, label: 'create-implementation-plan asking where the serializer should live' },
  },
  'harden-artifact': {
    demo: { cast: '24-harden-artifact', cols: 72, rows: 21, label: 'harden-artifact fixing a proven gap in the plan, then handing off the next phase' },
    links: [{ href: '/fresh-eyes-review/', label: 'How the fresh eyes review works', internal: true }],
  },
  'split-plan-tasks': {
    demo: { cast: '22-split-plan-tasks', cols: 72, rows: 14, label: 'split-plan-tasks settling a task boundary, then appending the task list to the plan' },
  },
  'execute-plan-tasks': {
    demo: { cast: '23-execute-plan-tasks', cols: 72, rows: 12, label: 'execute-plan-tasks implementing one task, ticking it off and handing off the next' },
  },
  handover: {
    demo: { cast: '11-handover', cols: 72, rows: 14, label: 'handover flagging an unexplained deviation, then saving a PR description ready to paste' },
    links: [{ href: `${MEDIUM}/the-missing-step-in-agentic-coding-the-handover-d1963c3d2c1d`, label: 'Read more about handover' }],
  },
  'create-manual-test-instructions': {
    demo: { cast: '12-manual-test', cols: 72, rows: 8, label: 'create-manual-test-instructions saving a manual test file' },
  },
  'review-ticket': {
    demo: { cast: '13-review-ticket', cols: 72, rows: 11, label: 'review-ticket finding two questions to resolve before the ticket can start' },
  },
  'verify-understanding': {
    demo: { cast: '21-verify-understanding', cols: 72, rows: 19, label: 'verify-understanding using the ticket review to correct your explanation of the feature' },
  },
  'check-ticket-implementation': {
    demo: { cast: '18-check-ticket', cols: 72, rows: 10, label: 'check-ticket-implementation reporting the tally and the requirements that need attention' },
  },
  'ensure-self-contained-doc': {
    demo: { cast: '30-ensure-self-contained-doc', cols: 72, rows: 22, label: 'ensure-self-contained-doc filling the gaps a fresh reader found in a plan' },
  },
  'grill-me': {
    demo: { cast: '31-grill-me', cols: 72, rows: 20, label: 'grill-me asking two questions, then listing the settled decisions' },
    links: [MATT_POCOCK_SKILLS],
  },
  'prepare-prompt': {
    demo: { cast: '32-prepare-prompt', cols: 72, rows: 12, label: 'prepare-prompt writing the prompt for a session that checks a fix' },
  },
  'generate-lessons': {
    demo: { cast: '33-generate-lessons', cols: 72, rows: 19, label: 'generate-lessons asking about your goal, then writing the first lesson' },
    links: [MATT_POCOCK_SKILLS],
  },
  'run-nx-checks': {
    demo: { cast: '34-run-nx-checks', cols: 72, rows: 12, label: 'run-nx-checks reporting each target, a test failure it left and the files it changed' },
  },
  'fetch-pr-review': {
    demo: { cast: '28-fetch-pr-review', cols: 72, rows: 14, label: 'fetch-pr-review confirming the planning folder, then saving the review' },
  },
  'refine-pr-review': {
    demo: { cast: '03-pr-review', cols: 72, rows: 32, label: 'fetch-pr-review saving the feedback, then refine-pr-review turning it into drafted replies and requirements' },
  },
  'review-code-assistant': {
    demo: { cast: '17-review-code-assistant', cols: 72, rows: 14, label: 'review-code-assistant suggesting a grounded finding with a comment ready to paste' },
  },
  'extract-pr-review-rules': {
    demo: { cast: '29-extract-pr-review-rules', cols: 72, rows: 25, label: 'extract-pr-review-rules triaging the rules it found, then applying them through self-improve' },
  },
  'maintainer-review': {
    demo: { cast: '20-maintainer-review', cols: 72, rows: 15, label: 'maintainer-review delivering its verdict, a comment it checked and the next action' },
  },
  'fresh-eyes-review': {
    demo: { cast: '04-fresh-eyes', cols: 72, rows: 26, label: 'fresh-eyes-review reviewing a named branch in a clean context and judging the findings' },
  },
  'self-review': {
    demo: { cast: '25-self-review', cols: 72, rows: 29, label: 'self-review walking through two findings on a branch, then saving the report for the PR' },
  },
  'context-checkup': {
    demo: { cast: '05-context-checkup', cols: 72, rows: 16, label: 'context-checkup proposing a trim' },
    links: [{ href: `${MEDIUM}/keep-your-ai-agents-context-window-sharp-7255d83a8949`, label: 'Read more about keeping the context window sharp' }],
  },
  'memory-doctor': {
    demo: { cast: '16-memory-doctor', cols: 72, rows: 12, label: 'memory-doctor recommending where to move a memory entry' },
    links: [{ href: `${MEDIUM}/keep-your-ai-agents-memory-clean-and-organized-with-memory-doctor-a79f7174f257`, label: 'Read more about memory-doctor' }],
  },
  'agentify-project': {
    demo: { cast: '19-agentify-project', cols: 72, rows: 29, label: 'agentify-project auditing the setup and applying each step on approval' },
  },
  'compact-docs-writer': {
    demo: { cast: '14-compact-doc', cols: 72, rows: 10, label: 'compact-docs-writer suggesting a shorter line and showing the word count before and after' },
  },
  'compact-skill-creator': {
    demo: { cast: '15-create-skill', cols: 72, rows: 11, label: 'compact-skill-creator asking how the skill should be triggered, then drafting it' },
  },
  'self-improve': {
    demo: { cast: '06-self-improve', cols: 72, rows: 14, label: 'self-improve capturing a lesson as a doc diff' },
  },
  'use-conversational-language': {
    demo: { cast: '07-explain-refactor', cols: 72, rows: 16, label: 'use-conversational-language rewriting a refactor explanation' },
    links: [{ href: `${MEDIUM}/how-to-use-ai-to-generate-texts-that-sound-like-a-human-would-actually-write-them-c7eef78e0b42`, label: 'Read more about giving your agent a human voice' }],
  },
  'explain-in-simple-language': {
    demo: { cast: '26-explain-simple', cols: 72, rows: 14, label: 'explain-in-simple-language rewording an unclear answer' },
  },
};
