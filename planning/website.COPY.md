# COPY: agent-toolkit website

This file mirrors the shipped user-visible copy: the source code is the truth and every copy change
syncs here (see AGENTS.md; process changed 2026-08-02, no approval gate since). Earlier approval
history: 2026-07-27 copy session including block order; §5-§10 page metadata 2026-07-31; §5-§8 page
URLs and titles 2026-08-01; group cards (§2b), slimmed homepage and the four reworked meta
descriptions 2026-08-02. `website.DESIGN.md` holds layout/visuals, `website.DECISIONS.md` the tech
and scope. The site is a homepage overview, seven category pages (the site's copy calls them groups;
§5-§10 and §14), one page per skill (§14), an About page (§15), the generated catalogue `/skills/`
(§16), a 404 page (§17), a FAQ page (§18) and, since 2026-12-29, three docs pages: Getting started
(§19), Core principles (§20) and Opinionated rules (§21). Every page the docs sidebar lists shows it
(§22). Every page ends on the footer (§13). Homepage block order: §1 hero, §2 problem, §2b card
grid, §3 principles, §4 philosophy, §11 rules, §12 feedback. Each skill's text and demo live on its
skill page; §5-§10 and §14 give them, with what each category page holds. In those texts every skill
name, with or without its slash, is a link to that skill's page (mono bold, blue), except the page's
own name, which is plain mono bold. Bullet items render as the deck pattern: **bold lead** followed
by a muted detail span (no literal dash between them). Skill names in bullets are mono. Demo lines:
`>` input box, `✻` muted spinner, `⏺` agent output; numbered options with `❯` on the highlighted one
and `(recommended)` in green. In voice demos the `⏺` is pink for the stiff AI reply and green for
the human one. Under every demo a folded `Read this demo as text` holds the same lines as text,
spinners left out.

## 0. Nav (every page)

- Wordmark (mono green, links home): agent-toolkit — prefixed with a ← arrow on subpages
- Theme toggle (icon-only: dark/light/system)
- Docs, to `/getting-started/` (2026-12-29, in place of Skills)
- About us, to `/about` (added 2026-08-03); below `sm` it reads `About`
- Below `sm` the GitHub link is the 16px Lucide icon, `aria-label="GitHub"`, instead of the word
- GitHub, with the star count appended (`★ 1,284`), to the repo
- Install button, to the hero install terminal
- Under the nav, below 1024px, on a page with the docs sidebar: the bar that shows where the page
  sits (§22)

## 1. Hero (centered)

Demo window (traffic-light dots, two exchanges):

```
> Draft an answer for my colleague
⏺ (pink) "Thank you for this valuable feedback! You are absolutely right about the code
  duplication. I have carefully refactored the implementation by extracting the shared logic
  into a dedicated helper method, ensuring improved maintainability and adherence to the DRY
  principle."
> /use-conversational-language Draft an answer for my colleague
✻ Drafting in a human voice…
⏺ (green) "good catch, I extracted the duplicate code to a shared method"
```

- h1 (mono): `agent-toolkit` + blinking green cursor
- Tagline: Minimalistic skills and rules for AI coding agents, to assist your daily work in any
  software engineering project
- Homepage title `agent-toolkit · skills and rules for AI coding agents`; meta description
  (2026-12-21) `Minimalistic skills and rules for AI coding agents such as Claude Code, OpenCode,
  GitHub Copilot, Codex and Kimi, to assist your daily work in any software engineering project`
- Chips: `Project-agnostic` (green) · `Works with any agent` (blue) · `MIT` (orange)
- Install terminal (copy button): comment `# install with one command`, command
  `git clone https://github.com/eai-org/agent-toolkit.git && cd agent-toolkit && ./install.sh`
  (The sticky nav's install button anchors here from every page; the standalone "Get it" section
  was dropped.)
- Below it (muted sans 13px, max 600px, added 2026-10-10): On agent harnesses such as
  Claude Code, the installer also adds a hook that pulls the repo and reruns your install once a
  day, so your skills and rules stay up to date. Turn it off with `./install.sh --no-auto-update`. (The
  command is an inline code chip, the final period outside it.)
- Below that, one mono line (added 2026-10-10, replaces the single 2026-07-27 link, Francesco's
  2026-10-10 decision): `Other ways to install:` muted, then four blue links, same tab:
  [agentwheel](https://github.com/eai-org/agent-toolkit/blob/main/docs/install-with-agentwheel.md) ·
  [skills.sh](https://github.com/eai-org/agent-toolkit/blob/main/docs/install-skills.md#install-via-skillssh) ·
  [Claude Code plugin](https://github.com/eai-org/agent-toolkit/blob/main/docs/install-skills.md#install-via-claude-code-plugin-marketplace) ·
  [README →](https://github.com/eai-org/agent-toolkit#how-to-install-the-skills)
- Star line (last in the hero, below these lines, orange ★): agent-toolkit is open source and free to
  use. If it helps you, [a star on GitHub](https://github.com/eai-org/agent-toolkit) is much appreciated.

## 2. The problem (pink)

- Kicker: The problem
- Heading: Different projects, same repetitive tasks
- **Every project is a different world** tech stacks, trackers, conventions, AI adoption
- **Yet the daily tasks repeat everywhere** fetch a ticket, refine it, plan, review, reply
- **agent-toolkit gives your agent a skill for each of them** generic enough to use in any project
- Quote panel: "I kept rebuilding the same AI setup in every project, so I built one that works
  everywhere."

## 2b. What's inside (blue)

- Kicker: What's inside
- Heading: Skills for everyday software engineering
- Seven cards in a 2-col grid, one per group page; each card: kicker in the group hue, bold title,
  muted line, count bottom-left, blue `Open →`. The same cards, compact (kicker + title only),
  reappear two at a time in the "Keep going" footer of every group page (§14); there a title too
  long for one line can get a compact stand-in (no card has one). Card copy:

| page | kicker (hue) | title | line |
|---|---|---|---|
| `/task-workflow` | Task workflow (green) | Refine-Plan-Act-Consolidate (RPAC) | Take a bug fix or a new feature from ticket to reviewed code in four phases, and catch misunderstandings before any code is written. |
| `/pr-review-assistants` | PR reviews (orange) | Let AI speed up both sides of your code reviews | Code review is the new bottleneck. Your agent helps you triage the feedback you receive and prepare the reviews you give, while you stay in full control. |
| `/fresh-eyes-review` | Fresh eyes review (pink) | Make self-reviews more effective | An agent finds little wrong with its own work. A sub-agent with a clean context sees the change, never the reasoning behind it, and finds much more. |
| `/context-hygiene` | Context & memory (blue) | Keep your context sharp | Check what auto-loads into every session before you even type, and optimize it. Clean up your agent's memory and give your project a lean setup. |
| `/skills-docs-authoring` | Skill & doc authoring (purple) | Get the best out of your AI agents | Write compact, effective skills and governing docs, and let your agents learn from their own mistakes, so they get smarter over time. |
| `/talking-to-humans` | Talking to humans (blue) | Make your agent write like a human | Your agent drafts PR comments and commit messages that read as if you typed them, and gives explanations you understand on the first read. |
| `/productivity` | Productivity (orange) | Use your agent for more than code | Stress-test a plan or an idea question by question, brief the next session with a single prompt, and study a new topic in short lessons. |

Under the grid (muted): Looking for one skill by name? [Every skill →](`/skills/`)

The card count is derived from the page's `skills` and `rules` arrays in `src/data/groups.ts` as "N skills + M rules" (singular for one, the rules part only when the page has rules).

## 3. Principles (green)

- Kicker: Principles
- Heading: Core ideas behind every skill
- Six panes, 2-col grid, bold lead + small muted detail; inline links are mono blue,
  `target="_blank"`:
  1. **Keep the context window sharp** Single-purpose skills: each loads only what its task needs.
     [why →](https://medium.com/engineering-in-the-age-of-ai/keep-your-ai-agents-context-window-sharp-7255d83a8949)
  2. **Offload to files, pick up fresh** Agents lose focus in long sessions, so each phase of a task
     saves its result to a file that a fresh session can pick up or check. [how
     →](https://medium.com/engineering-in-the-age-of-ai/the-refine-plan-act-pattern-for-agentic-ai-coding-59ee013e4427)
  3. **Human in the loop** The agent recommends, you decide. It explains each choice in plain words
     and waits for your go-ahead.
  4. **Never guess** The agent reads the existing code first and asks you when in doubt.
  5. **Agents learn from their own mistakes** With your approval, corrections and accepted review
     findings become lasting lessons in your skills and docs. [more
     →](https://medium.com/engineering-in-the-age-of-ai/my-approach-to-agentic-skills-e08dc6c0d1cd)
  6. **Versatile by design** Any project, any stack, team or solo.
- Footer link (same tab, 2026-12-29): [The principles in full →](`/core-principles/`). The panes
  come from `src/data/principles.ts`, which also feeds that page (§20).

## 4. Philosophy (green)

- Kicker: Philosophy
- Heading: A toolkit, not a framework
- Intro (muted): There are great frameworks that activate on their own, whatever you are doing.
  agent-toolkit deliberately takes the opposite approach:
- Two comparison panels (stack on mobile):
  - `auto-activating frameworks` (muted title): a whole methodology / the agent drives / fuller
    context, fewer commands to remember
  - `agent-toolkit` (green title): use only the parts you need / you drive, the agent assists /
    sharp context, predictable behavior
- No trade-off quote.
- Footer link (same tab, 2026-12-29): [Why we chose a toolkit
  →](`/core-principles/#a-toolkit-not-a-framework`)

## 5. Task workflow (green)

- Heading: Refine-Plan-Act-Consolidate (RPAC)
- Intro (muted, two paragraphs, bold as marked, file names mono; "RPAC pattern" is an inline link):
  1. These skills take you through a bug fix or a new feature, from fetching the ticket to handing
     the finished code over for review.
  2. They are based on the [RPAC
     pattern](https://medium.com/engineering-in-the-age-of-ai/the-refine-plan-act-pattern-for-agentic-ai-coding-59ee013e4427),
     which keeps the requirements and the plan in files, separate from the code. If the agent
     misunderstands the ticket, you catch it in **REQUIREMENTS.md**, before any code is written. And
     if the implementation goes wrong, you throw it away and restart from **PLAN.md**, not from
     scratch.
- Flow: five equal-size stage boxes (stretch grid, arrows between). The phase name links its
  phase section (`/task-workflow/#ticket`, `#refine`, `#plan`, `#act`, `#consolidate`), each
  command links its skill page. Bold marks: WHAT, HOW, file names and commands (file names and
  commands also mono).
  - **Ticket** (muted border): **/fetch-ticket** downloads the ticket from your tracker into
    **TICKET.md**, or you write the file by hand
  - **Refine** (green): **/refine-ticket** defines the **WHAT** and outputs **REQUIREMENTS.md**.
    Optional: **/harden-artifact** checks it with fresh eyes (2026-12-29)
  - **Plan** (blue): **/create-implementation-plan** defines the **HOW** and outputs
    **PLAN.md**. Optional: **/harden-artifact** checks it with fresh eyes
  - **Act** (orange): a fresh session executes the plan, writing code and running checks. Or task
    by task with **/split-plan-tasks**, then **/execute-plan-tasks**
  - **Consolidate** (purple): **/self-review** checks the work with fresh eyes, then **/handover**
    writes your PR description into **HANDOVER.md**
- Phase sections (2026-10-13, rows since 2026-12-21; kicker in the stage hue + sans h2, then the
  rows of the phase's skills, each a name linking its skill page and its §16 line): Ticket / Start
  from the ticket: fetch-ticket, attach-to-ticket · Refine / Agree on what to build: refine-ticket,
  harden-artifact (2026-12-29), then the lead demo under the muted line `See /refine-ticket in
  action:` · Plan / Decide how to build it: create-implementation-plan, harden-artifact · Act /
  Build it, muted line: Execute the whole plan with a plain prompt, or split it into small tasks and
  review each one before the next starts. Then the "Execute the plan" block (§14) and, under the
  muted label `Or one task at a time`, split-plan-tasks and execute-plan-tasks · Consolidate /
  Review and hand over, muted line: Before you hand the code over, run /self-review: a sub-agent
  with a clean context reviews the changes and catches what the session that wrote them misses.
  Inline link, same tab: [See the fresh eyes review →](`/fresh-eyes-review/`). Then handover · Any
  time / Extra workflow skills, muted line: Not part of the main flow, but useful when a task needs
  them. Then create-manual-test-instructions, review-ticket, verify-understanding,
  check-ticket-implementation, ensure-self-contained-doc. Then the plans-directory rule block (§14).
  The Consolidate muted line carries `id="fresh-eyes-review"`, where the fresh-eyes-review block
  was, so old links to that anchor still land.
- After the rule block (2026-12-21): Add-on / The workflow band (kicker muted), two muted
  paragraphs: (1) The workflow band is a Claude Code add-on that shows the current task right above
  the prompt. The first row lists the task's steps, like ticket, requirements, plan, split and
  execute, each marked done, current or to do. A button at the end of the row runs the next skill:
  in the picture below, **▶ Run plan** (mono) starts /create-implementation-plan. The second row
  shows the session's numbers, like cost, tokens, turns and time, with a Copy and an Expand button.
  (2) It works only in Claude Code, version 2.1.319 or later, and installs only with the [Claude
  Code
  plugin](https://github.com/eai-org/agent-toolkit/blob/main/docs/install-skills.md#install-via-claude-code-plugin-marketplace)
  (same tab), not with `./install.sh` or agentwheel. `/workflow-band off` hides it and
  `/workflow-band on` brings it back (each a code chip). Then the figure (`website.DESIGN.md`,
  /task-workflow), aria-label: The workflow band: the RPAC steps with ticket and requirements done,
  plan current, split and execute to do, and a Run plan button; under them $1.84 spent, last turn
  $0.31, 182.4k tokens, 14 turns, 6m 12s, with Expand and Copy buttons. Then the credit (13px
  muted): The cost, token and turn counters are adapted from [ponytail's
  band](https://github.com/DietrichGebert/ponytail) (`target="_blank"`).
- Then the footer link.
- Skill texts and demo scripts: §14.
- Page `/task-workflow` — title `Task workflow · agent-toolkit`; meta description
  `Refine-Plan-Act-Consolidate (RPAC): skills that take a bug fix or a new feature from ticket to
  reviewed code, each phase handing a file to the next.`;
  footer link (`target="_blank"`): [Read more about the task workflow →](https://medium.com/engineering-in-the-age-of-ai/how-i-use-ai-agents-to-solve-programming-tasks-daily-2a68a5828b8e)

## 6. Review assistants (orange)

Rewritten 2026-08-06 from the PR-review article, linked in the footer since it went live
2026-08-07.

- Heading: Let AI speed up both sides of your code reviews
- Intro (muted, two paragraphs, bold as marked): (1) AI helps developers push code faster, so there
is more to review than ever. Code review has become the new bottleneck. (2) These skills
  assist you on both sides: when **others leave feedback on your PRs** (/fetch-pr-review,
  /refine-pr-review), and when **you review someone else's code** (/review-code-assistant,
  /maintainer-review). /extract-pr-review-rules turns what your reviewers keep asking for into
  rules in your project's docs, for your agent to follow (added 2026-12-21, so the intro names
  every skill of the group). All five skills run locally and keep you in full control: the agent
  suggests, you decide, and nothing reaches your teammates without your go-ahead.
- Then the lead demo (refine-pr-review's, under `See /refine-pr-review in action:`), the
  five skill rows and the footer link. The texts below are the skill pages'.
- **fetch-pr-review** (demo added 2026-12-21), two paragraphs: (1) Give it a PR link. It saves all
the feedback in one self-contained **PR-REVIEW.md**, whether the PR lives on GitHub, Azure DevOps or
another platform your agent has an MCP server or CLI for. Fetching is all it does: you go through the comments in a fresh session, with
  /refine-pr-review. (2) It is for the feedback on your own PR. To review someone else's, use
  /review-code-assistant or /maintainer-review. Demo:

```
> /fetch-pr-review https://github.com/project/repo/pull/1234
✻ Fetching threads, verdicts and bot comments…
⏺ The PR links ticket 1234. Save the review in
  .agents/plans/1234-users/?
> y
⏺ Saved .agents/plans/1234-users/1234-users.PR-REVIEW.md
⏺ (muted) Next: /clear, then /refine-pr-review
  .agents/plans/1234-users/1234-users.PR-REVIEW.md
```

- **refine-pr-review**, two paragraphs: (1) Give it the **PR-REVIEW.md** that /fetch-pr-review
  saved. If you give it a PR link instead, a sub-agent fetches the feedback first. For each comment
  the agent reads the code behind it, then recommends what to do: address it, address part of it, or
  push back, with its reasons and a reply you can post. You make the final call: the debatable
  comments come one at a time, the obvious ones as a single batch to confirm. (2) You end up with
  two files. **ANSWERS.md** has your replies, to paste once your fixes are in. **REQUIREMENTS.md**
  has the changes you accepted: apply them right away when the fixes are small, or give the file to
  /create-implementation-plan when they need a plan. For a big set of changes it suggests a
  /harden-artifact check on the requirements first. When a comment you accept points to a mistake
  your agent could repeat, the skill suggests a lesson. The lessons you keep go at the bottom of
  **ANSWERS.md**, ready for /self-improve. Your PR is never touched. Demo (two steps with /clear
  between, extended 2026-08-06 to the output files and the hand-off line, and 2026-10-09 to the
  quoted comment, a muted reasoning line, partial recommended and the batch confirmation):

```
> /fetch-pr-review https://github.com/project/repo/pull/1234
✻ Fetching threads, verdicts and bot comments…
⏺ Saved .agents/plans/1234-users/1234-users.PR-REVIEW.md
> /clear
> /refine-pr-review 1234-users.PR-REVIEW.md
✻ Reading the code behind each comment…
⏺ The comment "serializeUsers should live in the service layer":
⏺ (muted) Moving it is right, but the CSV export reuses it, so keep a thin
  wrapper
    1. address
  ❯ 2. partial (recommended)
    3. push back
> 2
⏺ 8 more look straightforward to address: confirm them all?
> y
✻ Working through the remaining comments…
⏺ Saved 1234-users.PR-REVIEW.ANSWERS.md: the drafted replies
⏺ Saved 1234-users.PR-REVIEW.REQUIREMENTS.md: the accepted changes
⏺ (muted) Next: /clear, then /create-implementation-plan
  1234-users.PR-REVIEW.REQUIREMENTS.md
```

- **extract-pr-review-rules** (added 2026-12-21), two paragraphs: (1) Your reviewers keep asking for
  the same things in their PR comments. Give this skill a repo URL and it downloads every inline
  review comment from the repo's PRs. One sub-agent per reviewer reads that reviewer's comments and
  keeps only the conventions that apply beyond the line they were written on, like "never leave a
  TODO without a ticket". (2) You get all the rules in one list: strike the ones you don't want and
  reword the others as you like. Rules your docs already state are struck out for you. /self-improve
  then suggests a place for each rule you keep, usually the project doc on its topic, and shows you
  each change as a diff to approve. Run the skill again later and it picks up where it left off,
  reading only the newer comments. It never posts a comment or resolves a thread on the platform
  that hosts the repo. Demo:

```
> /extract-pr-review-rules https://github.com/project/repo
✻ Fetching every inline review comment to disk…
✻ One sub-agent per reviewer: 3 reviewers, 412 comments…
⏺ 4 rules. The one your docs already cover is struck out:
⏺ 1 · Angular: use inject(), not constructor injection · new · @anna
⏺ (muted) 2 · Testing: name specs after what they check · covered ·
  @ben
⏺ 3 · Errors: never leave a TODO without a ticket · new · @carla
⏺ 4 · Style: prefer early returns · contradicts docs/style.md · @ben
⏺ Strike, unstrike or reword any, then confirm the list.
> strike 4, the rest is fine
✻ /self-improve placing the 2 rules in your topic docs…
+ Use inject(), not constructor injection. [link](…#discussion_r1042)
+ Never leave a TODO without a ticket. [link](…#discussion_r2210)
⏺ Apply both diffs to docs/angular.md and docs/errors.md?
> y
⏺ Saved .agents/plans/pr-review-checkpoint.md
⏺ 412 fetched · 4 rules extracted · 1 covered · 1 struck · 2 applied
```

- **review-code-assistant**, two paragraphs: (1) A quick pass, locally in your terminal: you review,
  the agent assists. Give it a PR link or a branch. It reads the project's convention docs and the
  same diff the platform shows. If you give it a PR link, it also reads the PR's description and
  linked issues. Then it suggests comments in a human voice, in the same order as the diff, so you
  can scroll the PR and the terminal side by side. It suggests a comment only when it can point to
  concrete evidence: an actual failure, a convention it can cite, or a simplification it can prove.
  Zero comments is a valid outcome. **You** decide what to post. (2) Is the merge your call?
  /maintainer-review also checks every comment on the PR and ends with a verdict. Demo (added
  2026-08-06; heading line, expected-vs-actual explanation and the suggested comment as three
  outputs since 2026-10-09; the suggested comment renders green, the human-voice color):

```
> /review-code-assistant https://github.com/project/repo/pull/5678
✻ Diffing 5678-orders against main, reading the PR intent…
✻ Checking every changed file against the project conventions…
⏺ Adds the pending_review status to the order list. 1 comment:
⏺ 1 · src/orders/order-list.component.ts:87
⏺ The list keeps only orders with status === 'pending', but this PR
  adds 'pending_review': orders under review drop out of the list, with
  no error.
⏺ (green) Suggested comment: "should this also match 'pending_review'?
  otherwise orders under review won't show up in the list"
```

- **maintainer-review** (added 2026-10-09), three paragraphs, the third: Your own PR? That is what
  /self-review is for. The first two: (1) Give it a link to the PR and it reads everything first:
  the description, every linked issue and PR, and every comment, bot comments included. For each
  comment it checks two things: was it answered, and does it still apply to the latest code. It
  never takes a claim like "fixed in the latest push" as fact, whoever wrote it: it checks the code
  first. (2) Then it reviews the diff the same way /review-code-assistant does, and has a sub-agent
  with fresh eyes double-check the findings before you see them. You get one verdict: whether the PR
  can merge and, if not, what stands in the way. Nothing gets posted, approved or pushed until you
  say so, and you see the wording first. If you ask, it can push a fix to the contributor's branch,
  without ever rewriting their history. Demo:

```
> /maintainer-review https://github.com/project/repo/pull/912
✻ Fetching the PR, 2 linked issues and 14 comments…
✻ Checking every comment against the latest push…
✻ Reviewing the diff, then double-checking with fresh eyes…
⏺ Verdict: finding 1 blocks the merge
⏺ 1 · src/billing/invoice.ts:212 the discount is applied after
  rounding, so totals can be off by a cent (blocking)
⏺ Comment by @dana, 3 Oct: answered with "fixed in the latest push",
  but it still applies
⏺ (muted) Next: draft a comment on finding 1 for the author. Nothing gets
  posted until you say so.
```

- Page `/pr-review-assistants` — title `PR review assistants · agent-toolkit`; meta description
  `Code review is the new bottleneck. Let AI speed up both sides of it, the feedback you receive
  and the code you review, while you stay in full control.`;
  footer link (`target="_blank"`): [Read more about the PR review skills →](https://medium.com/engineering-in-the-age-of-ai/let-ai-speed-up-both-sides-of-your-code-reviews-while-you-stay-in-full-control-3b059506ef39)

## 7. Fresh eyes review (pink)

Revamped 2026-08-14 alongside the "More powerful AI reviews with fresh eyes" article; the page
copy stays plain and newcomer-friendly, it does not quote the article.

- Heading: Let a sub-agent review the code
The two contexts are named "authoring session" and "reviewing session" (per user, 2026-08-14),
never "the session that did the work" or "the reviewer"; the user's own rewording (2026-08-15)
also uses "your main session" / "the main authoring session" for the authoring side, so those
casual variants are fine.

The whole page copy below is the user's own rewording (2026-08-15), applied with grammar fixes
only; do not reword it without asking.

- Intro (muted, two paragraphs): Ask an AI agent to review the code it just wrote, and it will
  not find much. Show the same changes to a fresh session, and it will return with many more
  findings. Some valid, some minor, others just noise. Even the best models behave like this:
  the authoring session is biased by its own reasoning. / After all, people are no different:
  finding mistakes in your own text is hard, while a colleague often spots them more easily.
  /fresh-eyes-review (linked to its skill page) gives your agent that colleague: a sub-agent
  that starts with a clean context. The user approved this one change on 2026-12-21: the skill
  name replaced "This skill", so the intro names and links its group's skill.
- Flow diagram closing the intro (round trip per the user's sketch, 2026-08-15): one tall
  Authoring session box on the left, a smaller Reviewing session box on the right, two
  diagonal arrows out of the tall box's upper edge and back into its lower edge, a label along
  each. On mobile the loop unrolls into three stacked boxes (the judging text becomes its own
  Authoring session box) with `↓ label` lines between them.
  - Authoring session (orange, tall): top text: The session that did the work (or has the reference:
    the TICKET, REQUIREMENTS, PLAN, etc.) and knows the goal. This is where you launch
    `/fresh-eyes-review` (mono, links the skill page).; bottom text: Receives the findings from the
    reviewing session and judges them, recommending which ones to address. (both texts per user,
    2026-08-15, uppercase doc names included; gap between them roughly 3-4 line breaks)
  - Arrow out, down right, label `the changes and their goal`
  - Reviewing session (pink, middle right): A clean context: it sees the changes, has full
    access to the codebase, and gets a summary of the goal (or the TICKET). It never sees the
    authoring session's reasoning: no PLAN or similar docs. (user's draft, 2026-08-15,
    grammar smoothed)
  - Arrow back, down left, label `the findings`
- Then the lead demo (fresh-eyes-review's, under `See /fresh-eyes-review in action:`),
  the two skill rows and the footer link. The texts below are the skill pages'.
- **fresh-eyes-review** (three paragraphs, then the "More than a code reviewer." part below; leads
  with how to invoke it, per user 2026-08-15: the copy must say you can name what to review in the
  command and that inferring is the no-input fallback): Run it from your main session and tell it
  what to review: it can be a branch, a commit, a git diff, a couple of files, even a document
  (for example a PLAN.md). Or just invoke it without arguments and it will figure out what to
  review on its own and ask you to confirm the prompt for the reviewing session. Approve it, or
  tweak it first, and the review will start in a clean context. / (on the skill page the flow
  diagram above follows this paragraph too, 2026-12-21) / The reviewing session sees the changes
  and their goal, and is free to check the whole codebase. It also looks for what the change
  forgot: when a file format, a payload or a config changes, it checks the samples, fixtures and
  docs that should have changed with it. What it never sees is the **reasoning** (bold on page) of
  the authoring session (no plan, notes, chat history, etc.). This part matters: hand it the
  reasoning that produced a bug, and chances are that it will overlook the bug for the same reason
  the authoring session did. It doesn't leave anything behind in your project: the tests it runs
  keep their reports out of it, and if it still creates a file, that file is removed before the
  findings come back (any file it changed is pointed out to you). / Findings come back to the main
  session: each one points at a file and describes how it actually breaks. No minor style
  nitpicks, no vague concerns, and "nothing found" is a valid answer by design. The reviewing
  session can't always distinguish a bug from an intentional choice, so the judgment is left to
  the main authoring session, which knows more about the task and will help you judge each
  finding. Then you decide what needs to be addressed.
- **self-review** (new copy added 2026-10-10, not part of the user's 2026-08-15 wording above; no
  article link), four paragraphs, the fourth: Working through a plan task by task?
  /execute-plan-tasks suggests it whenever a group of tasks is ready to become a PR. The first
  three: The sub-agent looks for anything that would block the merge. It also checks the changes
  against your project's own docs (contributing guide, code style) and looks for leftovers like
  debug prints and stray TODOs. Then the diagram (four boxes, `website.DESIGN.md`): **Your session**
  You run /self-review on your branch. Your session sums up the goal of the change in a sentence or
  two. → **Reviewer** A sub-agent with a clean context gets the branch and that summary, not the
  plan. It reports what would block the merge. → **Your session** Back in your session, you decide
  what to do with each finding: fix, dismiss or defer. You can discuss it first. →
  **SELF-REVIEW.md** A short report with every finding and what you decided. You paste it into the
  PR. / You go through the findings one at a time, each with a recommended answer. A finding you
  dismiss needs a reason a maintainer can follow. The agent applies the fixes you choose, and a new
  round then checks those fixes and what they touch, not the whole branch again. / The report shows
  your reviewers at a glance how many findings came up and what you did with them. Nothing is
  committed or pushed for you, and the PR description itself is a job for /handover. Someone else's
  PR? That is what /maintainer-review is for.
- Demo:

```
> /self-review
⏺ (muted) Goal: export users as CSV, without deleted users
✻ Reviewing 1234-users against main in a clean context…
⏺ 2 findings. One at a time:
⏺ 1 · src/users/exporter.ts:44 a leftover console.log dumps every row
  ❯ 1. Fix it (recommended)
    2. Dismiss
    3. Defer
    4. Discuss
> 1
⏺ 2 · src/users/exporter.ts:12 the empty-list guard repeats the
  controller's check at export.controller.ts:30
  ❯ 1. Dismiss: the nightly job calls it too, unguarded (recommended)
    2. Fix it
    3. Defer
    4. Discuss
> 1
✻ Round 2, checking the fix and what it touches…
⏺ Round 2 clean. Saved 1234-users.SELF-REVIEW.md: 1 fixed, 1 dismissed
⏺ (muted) Commit the fix, then run /self-review again to update the report
⏺ (muted) Run your checks, then paste the report into the PR. Never commit it.
```

- "More than a code reviewer.", the closing part of the fresh-eyes-review skill page text since
  2026-12-21 (muted, two paragraphs, no heading: the first opens with the bold lead-in
  **More than a code reviewer.**):
  Reviewing code is the classic case, but not the only one! You can easily point
  it at a document: type `/fresh-eyes-review the PLAN.md against the REQUIREMENTS.md` (mono,
  the whole typed command) even before any code is written. The same works for a requirements
  doc against its original ticket, and so on. / Other skills use `/fresh-eyes-review` (mono)
  as a building block. /self-review runs it on your branch before you open a PR,
  /harden-artifact runs it on a REQUIREMENTS.md or PLAN.md against its ticket, and
  /maintainer-review uses it to double check its own findings on someone else's PR, even when
  it found nothing. They pass in the changes, the goal and the review instructions themselves,
  so the review starts without asking you to confirm the prompt. Works with any agent that can
  spawn sub-agents. If yours can't, the review runs in the same session and the result is
  flagged as weaker.
- Demo:

```
> /fresh-eyes-review the 4521-archive branch
✻ Collecting the diff on 4521-archive…
⏺ The reviewing session will get: the diff on 4521-archive (6 files),
  the goal ("orders can be archived from the list") and the review
  rules. Not the plan, not this session's notes.
  ❯ 1. Spawn the reviewing session (recommended)
    2. Change the prompt
> 1
✻ Reviewing with fresh eyes in a clean context…
⏺ The reviewing session found 3 issues. Judged against the task:
⏺ 1 · src/orders/archive.service.ts:58 archived orders still count
  toward the open-orders badge
⏺ 2 · db/seed/orders.sql has no archived_at values, so the seeded list
  never shows an archived order and the archive filter can't be tried
  locally
⏺ (muted) 3 · "archiving has no undo": intentional, undo is out of scope for
  this ticket
  ❯ 1. Fix 1 and 2, dismiss 3 (recommended)
    2. Fix all three
    3. Chat about the findings
```

- Page `/fresh-eyes-review` — title `Fresh eyes review · agent-toolkit`; meta description
  `An AI agent reviewing its own code will tell you everything looks fine, while a fresh
  session finds the real problems. One command spawns a reviewing session with a clean
  context: it sees the changes but never the author's reasoning, and catches what the author
  can't.`;
  footer link (`target="_blank"`): [Read more about reviewing with fresh eyes →](https://medium.com/engineering-in-the-age-of-ai/more-powerful-ai-reviews-with-fresh-eyes-bfad221748c0)

## 8. Context & memory hygiene (blue)

- Heading: Keep your AI agent's context window sharp
- Intro (muted, two paragraphs): (1) An agent's reasoning is sharpest in the first part of its
  context window and degrades well before the window is full, so load only what the session needs.
  (2) Much of that first part is often used up before you even type: governing docs like AGENTS.md,
  skill descriptions, MCP servers and auto-memory all load at startup. To keep that load small, run
  these three skills from time to time. /context-checkup measures what loads and suggests trims.
  /memory-doctor moves what your agent saved in its memory to a place you control, or archives it.
  /agentify-project gives your project a lean setup, where detail docs load only when a task needs
  them.
- Then the lead demo (context-checkup's, under `See /context-checkup in action:`) and
  the three skill rows. The texts below are the skill pages'.
- **context-checkup**, two paragraphs: (1) Every session starts by loading your instruction files
  (CLAUDE.md, AGENTS.md and what they import), skill descriptions, MCP servers and the memory index.
  This skill measures what each one costs in tokens, then lists possible trims, starting with those
  that save the most and are easiest to undo. It changes nothing without your approval. (2) When
  a trim is a job for another skill, it tells you which: /agentify-project for an AGENTS.md or
  CLAUDE.md that grew too long, /memory-doctor for a long memory index. Page link
  (`target="_blank"`): [Read more about keeping the context window sharp
  →](https://medium.com/engineering-in-the-age-of-ai/keep-your-ai-agents-context-window-sharp-7255d83a8949)
- **memory-doctor**, two paragraphs: (1) Your agent saves facts to its auto-memory on its own, and
  they load into every session's context without you ever reviewing them. This skill goes through
  them with you, one entry at a time, and recommends what to do with each: move it to a place you
  control (a doc, a skill, a rule), archive it or keep it. Nothing changes without your
  confirmation. The aim is a memory that stays close to empty, so that you decide what reaches your
  agent's context. (2) When an entry moves to a doc, a skill or a rule, /self-improve writes it
  there, and you approve the change as a diff. Demo label `memory-doctor recommending where to move
  a memory entry`. Page link (`target="_blank"`): [Read more about memory-doctor
  →](https://medium.com/engineering-in-the-age-of-ai/keep-your-ai-agents-memory-clean-and-organized-with-memory-doctor-a79f7174f257)
- Demo:

```
> /context-checkup
✻ Measuring what auto-loads…
⏺ Tool search is off, so every MCP tool schema loads at startup. Top
  cost: the unused "jira" MCP server (6.2k of 18.4k tokens)
  ❯ 1. Disable it in this project (recommended)
    2. Keep it
    3. Show the full report
> 1
⏺ Done. Next startup: 12.2k tokens. To undo it, edit
  .claude/settings.json
```

- Memory-doctor demo:

```
> /memory-doctor
✻ Scanning the project memory…
⏺ 7 entries found. Entry 1: "always mock the clock in unit tests"
  belongs in docs/unit-testing-guidelines.md
  ❯ 1. Move it there (recommended)
    2. Archive it
    3. Keep it
    4. Something else
```

- **agentify-project** (added 2026-10-09, no article link), two paragraphs, the second: When it's
  done, it suggests /memory-doctor to move what your agent saved in its memory into the new docs,
  and /context-checkup to measure what now loads at startup. The first: It works whether your
  project has no agent setup yet or a half-finished one. The skill audits what you have, then moves
  it step by step to one setup that every teammate's agent can share. The short AGENTS.md links to
  detail docs that load only when needed, and a CLAUDE.md pointer is added only where Claude Code
  still needs one. Each step waits for your approval, and the skill never commits. Run
  **/agentify-project audit** at any time to check what no longer matches that setup. Demo (runs the
  full mode; the real menu is multi-select, rendered single-select with All):

```
> /agentify-project
✻ Auditing the agent setup…
⏺ CLAUDE.md is 180 lines and there is no AGENTS.md. What should I fix?
  ❯ 1. All (recommended)
    2. Entry files: AGENTS.md replaces CLAUDE.md
    3. Slim AGENTS.md into linked docs
    4. Gitignore hygiene
> 1
⏺ Step 1: rename CLAUDE.md to AGENTS.md. Claude Code reads AGENTS.md
  itself, so it needs no pointer. Apply?
> y
⏺ Step 2: move 4 sections into docs/, linked from AGENTS.md. Apply?
> y
⏺ Step 3: add the agent entries to .gitignore. Apply?
> y
⏺ Done. All steps applied, every reference checked.
⏺ (muted) Next: /memory-doctor, then /context-checkup
```

- Page `/context-hygiene` — title `Context hygiene · agent-toolkit`; meta description `Keep your AI
  agent's context window sharp: check what auto-loads before you even type, optimize it, clean up
  your agent's memory and give your project a lean setup.`; no footer link.

## 9. Skill & doc authoring (purple)

- Heading: Write compact skills and docs, and let your agents learn from their own mistakes
- Intro (muted): Skills and governing docs like AGENTS.md load into your agent's context again and
  again, so every needless word costs tokens and attention. /compact-docs-writer and
  /compact-skill-creator keep them compact and effective, and /self-improve turns your corrections
  into lasting lessons.
- Intro link, its own line under the intro (`target="_blank"`; same article as the
  "Agents learn from their own mistakes" pane in Principles, accepted overlap): [Read more about this approach to agentic skills →](https://medium.com/engineering-in-the-age-of-ai/my-approach-to-agentic-skills-e08dc6c0d1cd)
- Then the lead demo (self-improve's, under `See /self-improve in action:`), the three
  skill rows and the rules subsection. The texts below are the skill pages'.
- **compact-docs-writer**: A doc like AGENTS.md loads into every session, so every extra word costs
  tokens each time. Give this skill a doc your agents read again and again, or ask it for a new one.
  It shows you the change as a diff, with the word count before and after, so you can check that
  nothing was lost, and applies it only after your approval.
- **compact-skill-creator**: Tell it what a new skill should do, or which skill to improve. It asks
  you about whatever is still open, one question at a time, such as how the skill should be
  triggered. It keeps the description short, because that text loads in every session and costs the
  most, and moves details into files that load only when the agent needs them. The wording goes
  through /compact-docs-writer. Before it shows you the draft, it checks that the skill does not
  contradict itself, and it applies nothing until you approve.
- **self-improve**, two paragraphs: (1) Run it when your agent makes a mistake or doesn't behave the
  way you want. It finds the skill, doc or check (a lint rule, for example) that should have
  prevented the mistake, or proposes a new one if none fits. Then it shows you the lesson as a diff,
  and changes nothing until you approve. (2) Other skills use it too: /memory-doctor moves memory
  entries into the right doc with it, and /refine-pr-review, /self-review and /harden-artifact offer
  it when a review finding shows a lesson worth keeping.
- compact-docs-writer demo (the rewrite renders as git diff lines: pink `-` on faint red
  background, green `+` on faint green):

```
> /compact-docs-writer docs/onboarding.md
✻ Compacting the doc…
⏺ Suggested rewrite for docs/onboarding.md (excerpt):
- In order to run the tests, first install all of the dependencies.
+ Install the dependencies before running the tests.
⏺ Every rule kept, 128 words down to 74, measured with wc -w. Apply?
```

- compact-skill-creator demo:

```
> /compact-skill-creator create a skill that writes release notes from the merged PRs
⏺ How should this skill be triggered?
  ❯ 1. Manual: you invoke it yourself (recommended)
    2. Mandatory: auto-loads for release-notes work
✻ Drafting with compact-docs-writer…
⏺ Draft ready: skills/release-notes/SKILL.md, 84 words. Apply?
```

- self-improve demo (correction → lesson; the addition renders as a git diff line, green `+` on
  faint green background; since 2026-10-09 it ends on the word delta, no options menu):

```
> Some of the methods you generated are not called outside the service, change them to private
⏺ Done, buildHeader() and formatRow() are now private
> /self-improve
✻ Drafting with compact-docs-writer…
⏺ Suggested addition to docs/coding-standards.md:
+ Keep helper methods private unless they are used outside the class.
⏺ Not applied yet: +11 words, measured with wc -w. Apply?
```

- Rules subsection, hairline-separated before the Keep-going footer — sans-serif h2
  `Opinionated rules that support this approach`; intro (muted): Four opt-in rules, installed
  separately from the skills. Bullets, each closing with a mono
  [Read the rule →] link to its file under `rules/` on GitHub:
  - **compact-governing-docs** every edit to a skill or governing doc goes through
    /compact-skill-creator or /compact-docs-writer first.
  - **read-other-repos-governing-docs** before the agent edits another repo, like the one your
    skills live in, it reads and follows that repo's **AGENTS.md** (mono) or **CLAUDE.md** (mono),
    since those load on their own only in the project you're working in.
  - **self-contained-docs** planning docs and prompts written for a fresh session carry everything
    that session needs and nothing more. Prompts are written with /prepare-prompt.
  - **self-improve-on-correction** when you correct the agent on something a skill or governing
    doc covers, it offers to capture the lesson with /self-improve.
- Page `/skills-docs-authoring` — title `Skill & doc authoring · agent-toolkit`; meta
  description `Write compact, effective skills and governing docs, and let your agents learn from
  their own mistakes, so they get smarter over time.`; no footer link (the article link moved
  into the intro).

## 10. Talking to humans (blue)

- Heading: Make your agent's writing natural and easy to read
- Intro (muted, two paragraphs, reframed 2026-10-09): (1) Your agent writes two kinds of text for
  people. The first goes out under your name, like a PR comment or a commit message, and should read
  as if you typed it. The second explains things, to you in the session or to a teammate who reads a
  ticket review or test steps, and should be clear on the first read, even for someone who reads
  English as a second language. (2) There is one skill for each kind, /use-conversational-language
  and /explain-in-simple-language, and opt-in rules that apply them without you asking.
- Page order (2026-12-21): each subsection closes on the row of its skill; the three rule blocks
  follow both, under the sans-serif h2 `Rules that apply both skills automatically` and the muted
  line: Three opt-in rules, installed separately from the skills. No demo on this page: the two
  demos below play on their skill pages.
- Subsection `Texts that go out under your name` (sans-serif h2, hairline above), intro (muted):
  Your agent drafts chat replies, PR comments and commit messages in seconds, and the content is
  usually right. The voice is what feels off: a chat reply doesn't need the polish of a README, yet
  everything comes out in the same formal prose, and readers spot it as AI straight away.
- **use-conversational-language** With this skill the agent writes in simple, human language instead
  of fancy AI prose full of — em dashes — and stock words like "leverage" or "seamless". It adapts
  the voice to the kind of text, so a chat reply comes out more casual than a commit message, and
  keeps the meaning of what you asked it to say. Second paragraph, before the demo: Other skills use
  it too: /handover for your PR description, /review-code-assistant and /refine-pr-review for the
  comments and replies they draft for you. The skill page carries a second link after `Read the
  SKILL.md →` (`target="_blank"`): [Read more about giving your agent a human voice
  →](https://medium.com/engineering-in-the-age-of-ai/how-to-use-ai-to-generate-texts-that-sound-like-a-human-would-actually-write-them-c7eef78e0b42)
- **write-realistic-texts** opt-in rule that applies /use-conversational-language automatically
  whenever the agent
  writes something other people will read as if you wrote it, like a commit message, a PR
  comment or a chat message, even when writing wasn't the task you gave it. Before it posts a
  comment, a PR description or a chat message for you, it shows you the exact wording and waits
  for your go-ahead. Asking it to approve a PR or close a ticket doesn't approve the comment
  that goes with it.
- **no-nonsense-comments** (rule, added 2026-10-09, no demo) opt-in rule for code comments: the
  agent writes one only when a future reader who knows nothing about your session would still need
  it, for example to understand a trade-off the code can't show or an easily missed edge case. No
  notes about the session ("as discussed", "now also handles X") and no lines that restate the code.
  The comments it does write go through /use-conversational-language, so they read as if a colleague
  wrote them.
- Demo (two exchanges, pink/green ⏺ like the hero):

```
> Write a message to my colleagues on why we needed this refactor
⏺ (pink) "As part of this refactoring initiative, we have extracted the serializeUsers() method
  into a dedicated shared service — a strategic change that enhances reusability and paves the
  way for JIRA-1234, where the newly extracted method will be leveraged."
> /use-conversational-language Write a message to my colleagues on why we needed this refactor
✻ Drafting in a human voice…
⏺ (green) "extracted serializeUsers() to a shared service so we can reuse it in JIRA-1234"
```

- Subsection `Explanations that are easy to follow` (sans-serif h2, hairline above), intro (muted,
  two paragraphs): (1) Your agent has just read files and tool output you never saw, and it explains
  things in its own shorthand, as if you had seen them too. So an answer can be correct and still
  hard to follow. (2) Not a native English speaker? A separate rule, which you copy and fill in
  yourself, makes your agent talk to you in your own language, while everything it writes into the
  project stays in English. Inline link (`target="_blank"`): [Get the use-my-mothertongue rule
  →](https://github.com/eai-org/agent-toolkit/blob/main/docs/use-my-mothertongue-rule.md)
- **explain-in-simple-language** (added 2026-10-10) Put /explain-in-simple-language before your
  question, or run it on its own when an answer is hard to follow. The agent then drops its own
  shorthand, names things concretely, uses plain words and puts one idea in each sentence. Only the
  wording changes: the text stays as precise as it was. The agent can also use the skill without
  being asked, including for documents a teammate reads, like a **TICKET-REVIEW.md** or test steps.
  For texts that should also read as if a person typed them, there is /use-conversational-language,
  which builds on this skill. Second paragraph, before the demo: Other skills in the toolkit use it
  when it is installed, for example in the questions /refine-ticket and /create-implementation-plan
  ask you, and in the TICKET-REVIEW.md that /review-ticket writes.
- Demo (before/after, pink/green ⏺ like the hero):

```
> Why do we pass the index here?
⏺ (pink) The class serves both directions, and the index only matters in one
  of them.
> /explain-in-simple-language Why do we pass the index here?
✻ Rewording it in simple language…
⏺ (green) The class does two jobs: reading the file the user uploads and
  writing the one they download. The index only matters for the reading
  job.
```

- **write-simple-explanations** (rule, added 2026-10-10, no demo) Opt-in rule that applies
  /explain-in-simple-language every time the agent asks you something, explains something (a
  decision, how code works, why a test failed), gives you a recap, or writes a document a person
  reads, like a ticket review or test steps. It also applies when you ask for an explanation or say
  you didn't understand. Short status lines ("done, tests pass") and documents written for other
  agents, like plans, stay as they are, except for any question in them that is meant for you.
- Page `/talking-to-humans` — title `Talking to humans · agent-toolkit`; meta description `Make your
  AI agents write texts that read as if you typed them, and explanations that are clear on the first
  read, even for non-native speakers.`; `/conversational-language` redirects here (Astro redirect
  stub); no page-level footer link (the voice article is a link on the use-conversational-language
  skill page).

## 11. Opinionated rules (pink)

- Kicker: Opinionated rules
- No heading, no demo (deliberately short).
- Intro (muted): A skill loads only when it's needed, while a rule applies in every session. That is
  why the rules are opt-in: get them all with `./install-opinionated-rules.sh` or pick only the ones
  you want. Examples:
- **git-read-only-by-default** no commits, pushes or resets unless you explicitly ask for them
- **no-ai-attribution** no AI co-author, session link or "generated with" footer in your commits and pull requests
- **no-nonsense-comments** only the code comments a future reader needs, none that restate the code
  or mention your session
- After the bullets (muted, added 2026-10-09): Not a native English speaker? One more rule makes
  your agent talk to you in your own language, while everything it writes into the project
  stays in English. Link (`target="_blank"`): [Get the use-my-mothertongue rule →](https://github.com/eai-org/agent-toolkit/blob/main/docs/use-my-mothertongue-rule.md)
- Footer link (same tab): [Check the full list of available rules →](`/rules/`)

## 12. Share your feedback (green, centered)

- Kicker: Share your feedback
- No heading.
- Line (muted): Got an issue or an idea? Tell us on GitHub.
- Link (mono blue, to the repo's GitHub issues): Open an issue →

## 13. Footer

No credits section. Every page ends on the footer (2026-12-21): the sentence "agent-toolkit is a
free, open-source collection of skills and rules for AI coding agents such as Claude Code, OpenCode,
GitHub Copilot, Codex and Kimi, made by Engineering in the Age of AI.", then the mono line
`agent-toolkit · MIT · FAQ`, FAQ linking `/faq/`.

## 14. Category pages and skill pages (2026-12-21)

Category pages (the group pages of 2026-08-02, reworked): a big centered mono h1 title (titles
below; no kicker), then the §5-§10 heading as h2 with its intro (/task-workflow keeps the flow
strip), then, where the category has a leading skill, the muted line
`See /<skill> in action:` over that skill's demo, then the muted label
`The skills in this group` over one row per skill (name linking the skill page, its §16 line),
then the rule blocks (mono rule name, muted text, mono link `Read the rule →` to GitHub), then
the page-level article link where §5-§10 defines one, then the closing "Keep going" footer: two
§2b cards in compact form, plus an `All groups →` link and an `Every skill →` link.
/task-workflow and /talking-to-humans spread their rows over their sections (§5, §10).

- Page titles (2026-08-01, "Task workflow skills" is Francesco's wording, the rest drafted):
  Task workflow skills · PR review assistants · Fresh eyes review · Context hygiene skills ·
  Skill & doc authoring · Talking to humans · Productivity skills.
- Leading skills: /task-workflow refine-ticket · /pr-review-assistants refine-pr-review ·
  /fresh-eyes-review fresh-eyes-review · /context-hygiene context-checkup ·
  /skills-docs-authoring self-improve. None on /talking-to-humans and /productivity.
- /task-workflow, under the flow strip: Each phase runs in a fresh session and hands a file to the
  next one, so the context stays sharp.
- Page `/productivity` (2026-12-21) — title `Productivity · agent-toolkit`; meta description `Use
  your agent for more than code: stress-test a plan or an idea, hand your work to a fresh session,
  and learn a new topic one short lesson at a time.`; h1 `Productivity skills`, h2 `Brainstorm, hand
  off and learn`; intro (muted): These three skills fit any session, whatever you are working on.
  /grill-me stress-tests your plan or idea, /prepare-prompt writes the prompt a fresh session needs
  to pick up your work, and /generate-lessons teaches you a new topic, one short lesson at a time.
  Then the three rows. No demo, no rules, no footer link.

Skill pages, `/skills/<name>/`, one per toolkit skill — title `<name> · agent-toolkit`; meta
description: the skill's §16 line as a sentence (capital first letter, final period, its
command before the period), or the sanitized toolkit description for a skill with no line.
Top to bottom, a part left out when it has nothing to show:

- The category's kicker, linking the category page; the skill name as h1; the §16 line, with
  its chip and command (run-nx-checks: `Nx workspaces only`,
  `./install.sh --exclude run-nx-checks`).
- The text, then the demo, both below.
- Links: `Read the SKILL.md →` (GitHub), then the skill's own links given with its text.
- `Where it fits in the task workflow`: the §5 flow strip with every phase of the skill marked
  (one box, or Refine and Plan on harden-artifact, 2026-12-29). On
  fetch-ticket, refine-ticket, create-implementation-plan, harden-artifact, split-plan-tasks,
  execute-plan-tasks, self-review and handover.
- `Needs`: a row per skill it needs, direct or not.
- `Used by`: a row per skill, then per rule, that needs it directly.
- `Install the whole toolkit (recommended)`: a box with the homepage's install command and a
  `copy` button; under it [Other ways to install →](`/getting-started/#other-ways`).
- `Install only this skill`: a box with the command
  `npx skills add eai-org/agent-toolkit --skill <name> <needs...>` and a `copy` button, no
  comment line.
- `More in <category kicker>` (`More in Task workflow`): the category's other skills as chips.
- `Next step:` and the next skill's command, on the workflow skills but handover: fetch-ticket
  → /refine-ticket, refine-ticket → /create-implementation-plan, create-implementation-plan and
  harden-artifact → /split-plan-tasks, split-plan-tasks → /execute-plan-tasks,
  execute-plan-tasks → /self-review, self-review → /handover.

Skill page texts (file names mono, bold as marked). The texts of the other categories' skills
are in §6-§10. The /task-workflow entries date from the 2026-08-02 RPAC revamp; each got its
sentences on what runs before and after it on 2026-12-21. The closing `Next:` line of a demo
renders muted.

- fetch-ticket: Once the ticket is a local file, no later session has to fetch it again. For a
  private tracker, connect its MCP server to your agent first (for GitHub, the **gh** CLI works
  too). No tracker? Write the **TICKET.md** by hand, and the next skills work with it the same way.
  If an attachment can't be downloaded, the skill warns you, and you can add the file yourself with
  /attach-to-ticket. Second paragraph: Once the ticket is saved, the skill prints the /refine-ticket
  command to run in a fresh session. Demo:

```
> /fetch-ticket https://yourproject.atlassian.net/browse/XX-1234
✻ Downloading the ticket and its attachments…
⏺ Saved to 1234-users.TICKET.md, with its attachments and a list of linked tickets
⏺ Next: /clear, then /refine-ticket 1234-users.TICKET.md
```

- attach-to-ticket (added 2026-10-09, demo 2026-12-21), two paragraphs: (1) Some attachments never
  make it into the **TICKET.md** that /fetch-ticket saves: a screenshot from a chat, a file behind a
  login. Paste the image, give the path to a file, or give a link that opens without a login. The
  agent saves the file next to **TICKET.md** and references it there with a short caption, so the
  next session finds it too. If you give no description, it suggests a caption and asks you to
  confirm it. If the ticket lists an attachment that could not be downloaded and your file seems to
  be that one, the agent asks you to confirm it. It only changes your local files: your tracker
  stays untouched. (2) If the ticket has no **REQUIREMENTS.md** yet, the skill ends with the
  /refine-ticket command to run in a fresh session. Demo:

```
> /attach-to-ticket [Image #1]
⏺ What does the image show? Suggested caption, read from the image:
  "Export dialog with the CSV option selected"
  ❯ 1. Use this caption (recommended)
    2. Write my own
> 1
✻ Saving the image next to 1234-users.TICKET.md…
⏺ Saved attachment-3.png and added it under Attachments in
  1234-users.TICKET.md
⏺ (muted) Next: /clear, then /refine-ticket 1234-users.TICKET.md
```

- refine-ticket, three paragraphs: (1) The agent reads the ticket and the code. It never guesses
  what they leave open: it asks you, one question at a time, each with a recommended answer. (2)
  Give it the **TICKET.md** that /fetch-ticket saved, or a ticket URL, which it fetches first. No
  ticket yet? A raw idea works too: the agent starts by asking you about the goal and the scope. If
  you ran /review-ticket before, it also reads the **TICKET-REVIEW.md** and checks with you whether
  its questions have been answered. (3) When the requirements are ready, you get the command for
  each possible next step: /harden-artifact to have a fresh session check them,
  /create-implementation-plan to plan the work, or /create-manual-test-instructions to write the
  test steps for QA. Demo:

```
> /refine-ticket 1234-users.TICKET.md
✻ Reading the ticket and the code…
⏺ Leave deleted users out of the export?
  ❯ 1. yes, leave them out (recommended)
    2. no, include them, marked as deleted
✻ Working through the remaining questions…
⏺ Saved 1234-users.REQUIREMENTS.md
⏺ Next: /clear, then /create-implementation-plan 1234-users.REQUIREMENTS.md
```

- create-implementation-plan, two paragraphs: (1) The agent studies the code first and asks you only
  what the code can't settle, one question at a time, each with a recommended answer. The
  **PLAN.md** it writes is self-contained, so a fresh session can execute it without opening the
  requirements or the ticket. (2) It plans from the **REQUIREMENTS.md** that /refine-ticket wrote.
  When the plan is saved, you get the prompt that executes it, plus two optional commands:
  /split-plan-tasks to break it into small tasks first, or /harden-artifact to have a fresh session
  check it before anything is built. Demo:

```
> /create-implementation-plan 1234-users.REQUIREMENTS.md
✻ Studying the requirements and the code…
⏺ The export needs a serializer. Where should it live?
  ❯ 1. extend the existing UsersService (recommended)
    2. create a new UserExportService
✻ Settling the remaining decisions…
⏺ Saved 1234-users.PLAN.md
⏺ Next: /clear, then "Execute 1234-users.PLAN.md" or /split-plan-tasks 1234-users.PLAN.md
```

- harden-artifact (added 2026-10-10; links: the default Read the SKILL.md → to GitHub, plus How the
  fresh eyes review works → to /fresh-eyes-review/, same tab), three paragraphs: (1) Run this
  optional check on a **REQUIREMENTS.md** or a **PLAN.md** before the next phase builds on it, when
  a task is complex or you want to be extra sure. Start it in a fresh session, not in the one that
  wrote the document. A sub-agent looks for mistakes, and the fresh session tries to disprove each
  finding, so you decide only on the ones that hold up, one at a time, each with a recommendation.
  Then the diagram (five boxes, `website.DESIGN.md`): **The document** A REQUIREMENTS.md or a
  PLAN.md, with its ticket and the code. → **Fresh reviewer** A sub-agent with a clean context
  checks the document against the ticket, the code and the related tickets. → **Your session** It
  tries to disprove each finding. Only the ones it could not disprove reach you. → **You** You
  decide what to do with each finding that survives: fix, dismiss or defer. → **Next phase** The
  fixed document, and the command that starts the next phase. (2) When the document is ready, you
  get the commands for the next phase. For a **REQUIREMENTS.md**: /create-implementation-plan and
  /create-manual-test-instructions. For a **PLAN.md**: /split-plan-tasks, or a prompt that executes
  the whole plan. If the plan is already split into tasks and no fix changed it, you get
  /execute-plan-tasks. /refine-ticket, /create-implementation-plan and /refine-pr-review all offer
  this check when they finish. (3) If the session that wrote the document is still open, run
  /ensure-self-contained-doc there first. It fills in what the next session needs and asks you what
  it does not know, but it doesn't check whether the document's claims are true. Demo:

```
> /harden-artifact 1234-users.PLAN.md
✻ Reviewing the plan in a clean context against ticket and code…
⏺ 2 findings. Challenged them: 1 disproved, 1 proven.
⏺ No step excludes deleted users, which the requirements demand
  (1234-users.REQUIREMENTS.md:41 "deleted users are excluded")
  ❯ 1. Fix it in the plan (recommended)
    2. Dismiss
    3. Defer
> 1
✻ Round 2: a new reviewer on the fixed plan…
⏺ No new findings. The plan is ready. Run one of these in a fresh
  session:
⏺ (muted) Execute the plan 1234-users.PLAN.md, then run the project's
  validation (lint, tests, build); report, never commit
⏺ (muted) /split-plan-tasks 1234-users.PLAN.md
```

- split-plan-tasks (added 2026-10-13), two paragraphs, the second: It finishes by printing the
  /execute-plan-tasks command to run in a fresh session. The first: A plan executed in one go leaves
  you with one large diff to review, and a structural mistake shows up only after everything is
  built. Give this skill the **PLAN.md** that /create-implementation-plan wrote and it splits the
  steps into small tasks. After each task the project still builds and its tests pass. The tasks
  come in groups, and each group makes one PR. Where the plan allows it, the first group already
  gives you something to click or run. Once you approve the split, the skill adds the tasks to the
  end of the plan, each with a check that confirms it is done and a suggested commit subject. The
  plan's own text stays as it was. Demo:

```
> /split-plan-tasks 1234-users.PLAN.md
✻ Reading the plan and working out the split…
⏺ 6 steps become 4 tasks in 2 groups. Group 1 delivers the export
  endpoint, so you can call it right away
⏺ Does the CSV format option get its own task?
  ❯ 1. no, it goes with the export endpoint (recommended)
    2. yes, a task of its own
✻ Appending the task list to the plan…
⏺ Added 4 tasks in 2 groups to 1234-users.PLAN.md
⏺ (muted) Next: /clear, then /execute-plan-tasks 1234-users.PLAN.md
```

- Execute the plan (non-skill block on /task-workflow, under Act: neutral-foreground mono title, no
  GitHub link; first sentence reworded 2026-10-13): Running the whole plan needs no skill at all.
  Open a fresh session and ask the agent to execute the plan: everything it needs is in **PLAN.md**.
  Ask it to run your project's checks too, so it verifies its own work. Demo:

```
> Execute the plan 1234-users.PLAN.md and run all the checks
✻ Executing step 4/6: wire the export button…
⏺ All 6 steps done. Lint, tests and build passing.
```

- execute-plan-tasks (added 2026-10-13), two paragraphs: (1) Run it on a plan that /split-plan-tasks
  broke into tasks, in a fresh session for each task. The session does that task and nothing beyond
  it, then runs the check the plan gives for it and your project's own checks. Then you review and
  commit: the agent never commits or pushes. If it has to make a small deviation from the plan, it
  writes down what changed and why in a **DECISIONS.md** next to the plan. Then the diagram (four
  boxes, `website.DESIGN.md`): **PLAN.md** The checklist of tasks that /split-plan-tasks added to
  the plan. → **Fresh session** It does one task, runs the checks and ticks the task off. Then it
  stops. → **You** You review the change and commit it. → **Next fresh session** It takes the next
  unticked task. (2) When a task is done, you get the command for the next one. A finished group of
  tasks makes one PR, so the skill suggests running /self-review before the next group starts. If a
  task's approach fails twice, or the task needs a bigger change than the plan describes, the agent
  stops and recommends going back to the plan: /create-implementation-plan to plan again from the
  requirements, or /harden-artifact to have a fresh session check the plan. Demo:

```
> /execute-plan-tasks 1234-users.PLAN.md
⏺ Task 1.1: add the export endpoint. Steps 2 and 3, satisfies AC-1
✻ Implementing the endpoint…
✻ Running the task's check, lint and tests…
⏺ Ticked 1.1 in 1234-users.PLAN.md. Changed export.controller.ts and
  export.service.ts
⏺ Commit once reviewed: feat(users): add the CSV export endpoint
⏺ (muted) Next: /clear, then /execute-plan-tasks 1234-users.PLAN.md 1.2
```

- handover, two paragraphs: (1) A reviewer who sees only the diff has to reconstruct the reasoning
  behind it. Give this skill a ticket id, or nothing for the current task. It collects the decisions
  made along the way from the ticket, the planning files and the session itself, and compares the
  plan with the actual diff. It never makes up a reason: when nothing explains a deviation from the
  plan, it asks you once, and if there is still no answer, it flags the gap for the reviewer. (2)
  The result is a **HANDOVER.md** with the PR title and the description, which also says what is
  still open. If your repo has a PR template, the description follows it, and the skill ticks only
  the boxes it can back up. Page link (`target="_blank"`): [Read more about handover
  →](https://medium.com/engineering-in-the-age-of-ai/the-missing-step-in-agentic-coding-the-handover-d1963c3d2c1d).
  Demo:

```
> /handover 1234
✻ Reading the task's planning files, the related ticket and the diff…
⏺ Found the ticket, requirements and plan for 1234-users
⏺ The plan doesn't cover the retry in exporter.ts:88. Why is it there?
  ❯ 1. I'll explain it (recommended)
    2. I don't know, flag it for the reviewer
> 2
⏺ Saved 1234-users.HANDOVER.md, ready to paste as your PR description
```

- create-manual-test-instructions ("Optional last step:" prefix dropped): Run it when you want to
  test your own change by hand, or when QA needs the test steps. The **MANUAL-TEST.md** it writes is
  short and covers what changed, how to reach the affected area, the behavior before and after, and
  what to verify, edge cases included. Demo:

```
> /create-manual-test-instructions 1234-users.REQUIREMENTS.md
✻ Reading the requirements and the code they cite…
⏺ Saved 1234-users.MANUAL-TEST.md. Someone who doesn't know the ticket
  can follow it
```

- review-ticket, two paragraphs, the second: To check that you understood the feature before you
  build it, run /verify-understanding on the review. /refine-ticket reads the review too, and first
  checks with you whether its questions have been answered. When the code already seems to do what
  the ticket asks, the review suggests /check-ticket-implementation as the next step. The first: Run
  it before a refinement meeting with your team, or just before you start on a ticket. It compares
  the ticket with the codebase, then writes a walkthrough of the feature in the voice of a senior
  developer briefing a colleague. It lists only the questions worth taking to whoever owns the
  requirements: small details that are easy to change later are left out, and so is any question the
  skill can answer itself from the code, the tracker, the designs or the docs. If a gap belongs to
  another team or another repo, you get a message ready to send to its owner. Demo:

```
> /review-ticket 1234-users.TICKET.md
✻ Comparing the ticket against the codebase…
✻ Challenging 3 candidate questions…
⏺ 1 question answered by the backend repo, 2 left to raise
⏺ 2 questions to resolve before starting
⏺ Saved 1234-users.TICKET-REVIEW.md with briefing and questions
⏺ (muted) Next: /verify-understanding 1234-users.TICKET-REVIEW.md
```

- verify-understanding (added 2026-10-09), two paragraphs: (1) Most skills in the toolkit write
  files for the next agent session. This one is for you. Run it on the **TICKET-REVIEW.md** that
  /review-ticket wrote, right after the review, or days later, just before you start coding. It asks
  you to explain the feature in your own words: who uses it, what they see and do, why it exists,
  and what each ticket adds. Then it asks about one weak spot at a time and corrects you, using only
  the review and the tickets. When they don't settle a point, it says so instead of making up an
  answer. Think of it as the last chat with your product owner before development starts. (2) It
  writes no files. At the end it gives you the /refine-ticket command for each ticket. Demo:

```
> /verify-understanding 1234-users.TICKET-REVIEW.md
⏺ Tell me about this feature in your own words: who uses it, what they
  do with it, and why it exists.
> Admins export the user list so support can find inactive accounts
⏺ Almost. The review says the export is there to bill licenses every
  month, not for support. So who relies on it?
> Finance. They bill per user, so deleted users must not show up in it
⏺ Right, that covers who uses it and why. Still open: the review
  doesn't say whether users deleted mid-month count for that month's
  bill. Ask your product owner before you start.
⏺ (muted) Next: /refine-ticket 1234-users.TICKET.md
```

- check-ticket-implementation (added 2026-08-07), two paragraphs: (1) Run it when you pick up a
  branch someone else started, or before you call a ticket finished. It splits the ticket into
  individual requirements and checks each one against the code. Each requirement gets its own
  verdict, with a short note and the **file:line** where it was checked. (2) The report goes into a
  **TICKET-STATUS.md**. It starts with the count of each verdict and the requirements that need
  attention. Give it a ticket link and it fetches the ticket first, with /fetch-ticket. Apart from
  that, the report is the only file it writes: your code and the ticket stay untouched. Demo:

```
> /check-ticket-implementation 1234-users.TICKET.md
✻ Splitting the ticket into single requirements…
✻ Checking 8 requirements against the code…
⏺ 6 ✅ done · 1 🟡 partial · 1 🟥 not done
⏺ Needs attention: CSV export, audit log entry
⏺ Saved 1234-users.TICKET-STATUS.md
```

- **plans-directory** (rule on /task-workflow, added 2026-10-10, no demo), after the Extra workflow
  skills rows and before the workflow band section: Opt-in rule that makes every session save its
  planning documents to the same place: one folder per task in the project's planning directory,
  **.agents/plans/** (mono) by default, with file names that say what each file is. Most skills that
  save a planning file, such as /fetch-ticket, /refine-ticket and /handover, already work this way:
  **1234-users.TICKET.md** (mono) and **1234-users.HANDOVER.md** (mono) both go into
  **.agents/plans/1234-users/** (mono). With the rule installed, the agent does the same for any
  other planning document it writes, like a design note or an investigation. If your project already
  has a planning directory of its own, the agent uses that one. `./install-opinionated-rules.sh`
  installs this rule along with all the others, or you can pick only the ones you want.
- ensure-self-contained-doc (added 2026-11-23, demo 2026-12-21), two paragraphs: (1) Run
  /ensure-self-contained-doc on a **REQUIREMENTS.md**, a **PLAN.md**, a brief or a saved prompt
  before you close the session that wrote it: that session still knows what the document leaves out,
  and the next one won't. Then the diagram (four boxes, `website.DESIGN.md`): **Writing session**
  The session that wrote the document. It still knows everything the document was written from. →
  **Fresh reader** A sub-agent plans the work from the document and your project. It cannot open the
  ticket or the notes behind it, unless the document links to them. → **Its report** What it had to
  ask, what it had to guess, and where the document contradicts itself. → **Writing session** It
  fills in only what the next session needs, and asks you what it does not know. (2) The skill never
  checks whether the document's claims are true. For a **REQUIREMENTS.md** or **PLAN.md**, that is
  the job of /harden-artifact, which you run in a session that didn't write the document. Demo:

```
> /ensure-self-contained-doc 1234-users.PLAN.md
⏺ (muted) Next session: "Execute the plan 1234-users.PLAN.md", without
  1234-users.TICKET.md and 1234-users.REQUIREMENTS.md
✻ A fresh reader plans the work from this file and the project…
⏺ 2 questions, no contradictions, no assumptions
⏺ Added to Step 3: one row per user, even with several licenses
⏺ Who sees the export button?
  ❯ 1. Admins only, like the rest of the users page (recommended)
    2. Admins and support
> 1
✻ Round 2: a new reader on the updated plan…
⏺ 2 rounds ran, the second changed nothing.
⏺ Added · "One row per user or per license?" → Step 3: "One row per
  user, even with several licenses."
⏺ Yours · "Who sees the export button?" → Step 4: "Only admins see the
  export button."
```

- grill-me (Productivity; added 2026-10-09, demo 2026-12-21; page link `target="_blank"`: [See the
  original by Matt Pocock →](https://github.com/mattpocock/skills)), three paragraphs: (1) Say
  **grill me** to stress-test a plan, a design or an idea before you build on it. The agent looks up
  the facts in the code and asks you only for the decisions. At the end you get a short list of the
  settled decisions to paste into your plan or ticket. (2) To get a file instead, use
  /refine-ticket: it runs the same interview on a ticket or a raw idea and saves a
  **REQUIREMENTS.md**. /create-implementation-plan then does the same for the technical decisions
  and saves a **PLAN.md**. (3, credit) This skill was originally created by [Matt
  Pocock](https://github.com/mattpocock) (`target="_blank"`). We adapted it slightly for this
  toolkit: the agent words its questions with /explain-in-simple-language when that skill is
  installed, so they are easy to follow. Demo:

```
> grill me: a nightly job that emails a CSV export of all users
⏺ Who gets the email? I recommend the finance mailbox only, since the
  file holds personal data. OK?
> yes
⏺ (muted) From the code: users.deleted_at marks deleted users, so no
  need to ask how to spot them
⏺ Does a night with no new users still send an email? I recommend yes,
  so a missing email means the job broke. OK?
> yes
⏺ Can I take these as settled? Paste them into your plan or ticket:
⏺ · Recipient: the finance mailbox only, the file holds personal data
⏺ · No new users: still emailed, so a missing email means a broken job
```

- prepare-prompt (Productivity; added 2026-10-09, demo 2026-12-21), two paragraphs: (1) Run it when
  you want a fresh session to continue your work, check it, or pick up what was left open. The
  prompt points to files instead of pasting them, and the skill checks every path and command in it.
  When the next session is meant to check the work, the prompt leaves out your current session's own
  conclusions, so they can't influence the check. (2) You don't need it between the phases of the
  [task workflow](`/task-workflow/`): skills like /refine-ticket, /create-implementation-plan and
  /harden-artifact already end with a ready command for the next session. Demo:

```
> /prepare-prompt a fresh session should check the export fix
✻ Reading the governing docs, checking every path…
⏺ ```
  Check that branch `1234-users` drops deleted users from the export.
  See AC-3 in `.agents/plans/1234-users/1234-users.REQUIREMENTS.md`.
  Read only: change no file and write nothing to git.
  Report each problem as file:line and why, or say there is none.
  ```
```

- generate-lessons (Productivity; added 2026-12-21; page link `target="_blank"`: [See the original
  by Matt Pocock →](https://github.com/mattpocock/skills)), three paragraphs: (1) It first asks why
  you want to learn the topic and keeps your answer in a **MISSION.md**, so every lesson serves your
  goal. Then it collects trusted sources to teach from, so the lessons don't depend on what the
  model happens to remember. (2) Each run writes one lesson and saves it in a workspace folder. The
  folder also keeps your preferences and a record of what you learned, so the next lesson starts
  from what you already know. (3, credit) This skill is adapted from the **teach** (mono) skill by
  [Matt Pocock](https://github.com/mattpocock) (`target="_blank"`). It applies
  /explain-in-simple-language to everything it writes, in the lessons and in chat, so you understand
  it on the first read. Demo:

```
> /generate-lessons reading Postgres query plans
⏺ Why do you want to learn this? What would tell you it worked?
> Our user export got slow and I want to find out why on my own
⏺ What do you already know about query plans?
> I write SQL every day but have never run EXPLAIN
✻ Looking for trusted sources…
⏺ Saved MISSION.md and RESOURCES.md, led by the Postgres docs on
  EXPLAIN
✻ Writing the first lesson, with a diagram and a quiz…
⏺ Lesson 1 is ready: open lessons/0001-read-a-query-plan.html
⏺ 3 lessons planned. The overview page and the summary of lesson 1 take
  6 minutes
```

- run-nx-checks (no category; added 2026-12-21), two paragraphs: (1) Run it before you commit, or
  ask for it in the prompt that executes your plan. Your uncommitted edits count as part of the
  change. If the change affects too many projects, the skill skips type-checking, tests and the
  build, and lists those projects so you can run it again on a single one. (2) It fixes only the
  failures that need no decision from you, like an auto-fixable lint error or a missing import, then
  runs the step again. A failing test that may have found a real bug stays as it is, so you can
  decide what to do. The final report covers every target, every failure it left open and every file
  it changed. Demo:

```
> /run-nx-checks
✻ Lint, format, typecheck, test and build on 5 affected projects…
⏺ Base: origin/main
⏺ lint clean · format clean · typecheck clean · build clean
⏺ test failing: users-data:test, exporter.spec.ts expects deleted
  users in the CSV. Not fixed: real bug or outdated test, you decide
⏺ Changed: export.controller.ts (lint --fix, unused import),
  exporter.ts (format:write)
```

- Texts in other sections: fetch-pr-review, refine-pr-review, extract-pr-review-rules,
  review-code-assistant, maintainer-review §6; fresh-eyes-review, self-review §7;
  context-checkup, memory-doctor, agentify-project §8; compact-docs-writer,
  compact-skill-creator, self-improve §9; use-conversational-language,
  explain-in-simple-language §10.

## 15. About page (added 2026-08-03)

- Page `/about` — title `About us · agent-toolkit`; meta description `agent-toolkit is made by
  Engineering in the Age of AI: free, MIT-licensed skills and rules, each used, tested and
  refined in real-world projects.` Reached only via the nav (§0).
- h1 `About us`, h2 `Engineering in the Age of AI`; intro (muted): Engineering in the Age of AI is a
  publication and community exploring the craft of software engineering as AI joins the team.
  agent-toolkit is how we put that craft into practice: every skill and rule is used, tested and
  refined in real-world projects.
- Three channel cards (§2b card look, external links, `target="_blank"`, 3-col on desktop);
  the action is the card's mono blue bottom line:

| kicker (hue) | title | line | action → href |
|---|---|---|---|
| Medium (green) | Read the articles | The ideas behind the toolkit, in depth: context hygiene, agentic skills, real-world AI workflows. | Read on Medium → https://medium.com/engineering-in-the-age-of-ai |
| Discord (purple) | Join the community | Questions, feedback and discussion with people who use AI agents in real projects. | Join the server → https://discord.com/invite/QaMTM8Cqy5 |
| LinkedIn (blue) | Follow the updates | New articles and toolkit news in your feed. | Follow us → https://www.linkedin.com/company/engineering-in-the-age-of-ai/ |

- Closing block, kicker `Free software` (orange): agent-toolkit is free software, released under the
MIT license. You can read, use and change it. Link (mono blue,
  to the repo): Browse the source on GitHub →
- No demos, no Keep-going footer.

## 16. Skills catalogue (2026-10-10, skills only 2026-12-29)

- Page `/skills/`, title `All skills · agent-toolkit`; meta description `Every skill in agent-toolkit on one page, each with a short description, a link to its own page and its source on GitHub.`
- h1 `All skills`, h2 `Every skill, on one page`; intro (muted): Everything the toolkit ships as a skill, group by group. Pick a name to open its page, or read its source on GitHub. The list is rebuilt from the toolkit repo every night.
- One section per group: hue kicker, h2 linking the group page, rows, `Open /<slug> →`.
- "Miscellaneous" (only when non-empty), intro: Skills that are not part of any group above.
- Closing line (muted; it carries `id="rules"`, where the rules list was until 2026-12-29): The opt-in rules have a page of their own: [Opinionated rules →](`/rules/`)
- Rows: name link to the skill's page, muted line with its skill names linked, `Read the SKILL.md →`. The same lines head the skill pages and fill the rows of the category pages. Lines are in `src/data/catalogue.ts`; a name with none shows its frontmatter description, sanitized (run-nx-checks has a chip and an inline-code command, see its row below).

Skill lines. A skill page's meta description is "<name> is an agent-toolkit skill that <meta, else line>.", at most 160 characters; a skill with no line gets "<name> is an agent-toolkit skill: <first sentence of its sanitized description>." `llms.txt` lists each skill page with its line.

| skill | line | meta |
|---|---|---|
| agentify-project | gets your project ready for AI agents, whichever ones your team uses: a short AGENTS.md index, shared skills and the right gitignore entries, in a lean setup you can audit at any time | gets your project ready for AI agents, with one lean setup the whole team can share |
| attach-to-ticket | saves a screenshot or file next to a fetched TICKET.md and references it there, or fills in an attachment /fetch-ticket could not download | saves a screenshot or file next to a fetched TICKET.md and references it there |
| check-ticket-implementation | checks how much of a ticket is already built, marking each requirement done, partial, not done or not verifiable in a TICKET-STATUS.md | checks how much of a ticket is already built and marks each requirement in a TICKET-STATUS.md |
| compact-docs-writer | writes or rewrites a doc in as few words as possible, without losing any rule or intent |  |
| compact-skill-creator | creates or edits skills, keeping them lean and effective |  |
| context-checkup | audits what auto-loads into your context window before you even type, and suggests reversible trims |  |
| create-implementation-plan | defines the HOW: settles the technical decisions with you and writes a PLAN.md a fresh session can execute | settles the technical decisions with you and writes a PLAN.md a fresh session can execute |
| create-manual-test-instructions | turns a ticket, its requirements or a code change into a MANUAL-TEST.md that someone who did not write the change can follow | turns a ticket, its requirements or a code change into a MANUAL-TEST.md a tester can follow |
| ensure-self-contained-doc | makes sure a document written for a fresh session stands on its own: a sub-agent with a clean context plans the work from it and reports what is missing, and the session that wrote it fills the gaps | makes sure a document you wrote for a fresh session stands on its own |
| execute-plan-tasks | implements one task of the PLAN.md checklist, runs your project's checks, ticks the task off and stops, so you can review and correct each change before the next task starts | implements one task of the PLAN.md checklist, then stops so you can review and correct the change |
| explain-in-simple-language | makes your agent explain things in plain words, so its answers, questions and documents are clear on the first read | makes your agent explain things in plain words, so you understand them on the first read |
| extract-pr-review-rules | lets your agent learn from a repo's PR review comments: it extracts the conventions your reviewers enforce and uses /self-improve to add the ones you approve to your project's docs | collects the conventions reviewers enforce in PR comments and adds the ones you approve to your docs |
| fetch-pr-review | collects the comments reviewers left on your PR into a PR-REVIEW.md, ready to triage with /refine-pr-review |  |
| fetch-ticket | downloads a ticket from Jira, GitHub, Azure DevOps or similar into a self-contained TICKET.md, with its attachments and a list of linked tickets | downloads a ticket from Jira, GitHub, Azure DevOps or similar into a local TICKET.md, with its attachments |
| fresh-eyes-review | a sub-agent with a clean context reviews a change and catches what the session that wrote it misses | has a sub-agent with a clean context review a change and catch what the session that wrote it misses |
| generate-lessons | teaches you a new topic over many sessions: short HTML lessons in simple language, with diagrams and quizzes, saved in a workspace that keeps your goal and what you learned | teaches you a new topic over many sessions with short HTML lessons in simple language |
| grill-me | interviews you about any plan, design or idea, one question at a time, each with a recommended answer, until every open point is settled | interviews you about any plan, design or idea, one question at a time, until every open point is settled |
| handover | packages a finished change as a PR description ready to paste: what it does and why, the decisions worth knowing, where to look | packages a finished change as a PR description ready to paste, so reviewers get the decisions behind the diff |
| harden-artifact | checks a REQUIREMENTS.md or PLAN.md against the ticket, the code and the related tickets in a fresh session, and you decide what to do with each finding that holds up | checks a REQUIREMENTS.md or PLAN.md against the ticket and the code in a fresh session |
| maintainer-review | reviews someone else's PR as the maintainer deciding whether it merges: every comment checked, every claim verified, nothing posted without your go-ahead | reviews someone else's PR as the maintainer deciding whether it merges, posting nothing without your go-ahead |
| memory-doctor | cleans up the memory your agent keeps accumulating on its own, moving each entry to a place you control or archiving it | cleans up your agent's memory, moving each entry to a place you control or archiving it |
| prepare-prompt | writes the prompt you paste into a fresh session to hand your work over, with only what that session can't find on its own | writes the prompt you paste into a fresh session to hand your work over |
| refine-pr-review | triages the feedback on your PR with you, comment by comment, drafting the replies and turning the accepted changes into a REQUIREMENTS.md | triages the feedback on your PR with you, comment by comment, drafting the replies |
| refine-ticket | defines the WHAT: checks the ticket, or a raw idea, against the codebase, settles the open decisions with you and saves a REQUIREMENTS.md | checks a ticket or a raw idea against the code, settles the open decisions with you and saves a REQUIREMENTS.md |
| review-code-assistant | prepares your review of a PR or branch: evidence-backed comments with file and line, nothing posted |  |
| review-ticket | tells you whether a ticket or a set of related tickets is ready to be picked up, and saves a feature walkthrough and the questions worth raising in a TICKET-REVIEW.md | tells you whether a ticket is ready to be picked up and lists the questions worth raising |
| run-nx-checks | formats, lints, type-checks, tests and builds the projects your change affects, fixes the failures that need no decision from you and reports the rest. Not on Nx? Leave it out with `./install.sh --exclude run-nx-checks` (chip: Nx workspaces only) | formats, lints, type-checks, tests and builds the Nx projects your change affects and fixes the clear-cut failures |
| self-improve | makes your agents learn from their own mistakes, saving each lesson in the skill, doc or check where it belongs |  |
| self-review | gets your branch merge-ready before you ask for a review: a sub-agent with a clean context reviews it the way a maintainer would, then you decide what to do with each finding and get a short SELF-REVIEW.md to paste into the PR | gets your branch merge-ready before you ask for a review: a sub-agent with a clean context reviews it first |
| split-plan-tasks | breaks a PLAN.md into small tasks you can review and commit on their own, grouped into PRs, and adds them to the plan as a checklist once you approve | breaks an implementation plan into small tasks you can review and commit on their own, grouped into PRs |
| use-conversational-language | gives your agent a human voice for PR comments, chat replies, commit messages and code comments, so they read as if you typed them | gives your agent a human voice, so PR comments and commit messages read as if you typed them |
| verify-understanding | checks that you understand a feature before you build it: you explain it in your own words, and the agent asks questions and corrects you from the TICKET-REVIEW.md | has you explain a feature in your own words and corrects you before you build it |

## 17. 404 page (2026-12-21)

- Title `Page not found · agent-toolkit`; meta description `This page does not exist. Go back to
  the homepage, or look a skill up by name in the list of all skills.`; not indexed.
- h1 `Page not found`, h2 `There is nothing at this address`; line (muted): The page may have
  moved, or the link was mistyped. These two pages lead to everything on the site:
- Links (mono blue, same tab): [Go to the homepage →](`/`) ·
  [Every skill →](`/skills/`)

## 18. FAQ page (2026-12-21)

- Page `/faq/`, title `FAQ · agent-toolkit`; meta description `Answers to the common questions
  about agent-toolkit: what it is, which AI coding agents it works with, how to install it and
  whether it is free.` Reached from the footer (§13) and the docs sidebar (§22). Also in
  `llms.txt` under `## FAQ`.
- h1 `FAQ`; each question an h2, its answer muted, then its link (mono blue):
  - What is agent-toolkit? A collection of small skills and opt-in rules for AI coding agents,
    made by Engineering in the Age of AI. Each skill turns a repetitive daily task, like fetching
    a ticket, planning a change or reviewing a PR, into something you start with one command,
    while you keep making the decisions. You use only the parts you need, in any project and
    tech stack.
  - Which agents does it work with? It works with Claude Code, OpenCode, GitHub Copilot, Codex,
    Kimi and others. The skills and rules are plain Markdown files, so nothing ties them to one
    agent.
  - How do I install it? Clone the repository and run `./install.sh`. The rules are opt-in and
    install separately with `./install-opinionated-rules.sh`. You can also install with
    agentwheel, skills.sh or the Claude Code plugin marketplace. Link: See the install options →
    (`/getting-started/`)
  - Is it free? Yes, it is free and open source, released under the MIT license. Link (new tab): Browse the source on GitHub →

## 19. Getting started page (2026-12-29)

- Page `/getting-started/`, title `Getting started · agent-toolkit`; meta description `Install
  agent-toolkit with one command, check that your agent sees the skills, and learn how the daily
  update and the opt-in rules work.` No demo. In `llms.txt` right after the homepage.
- h1 `Getting started`, then seven sections, each heading an h2; texts muted, commands as code
  chips, skill names linked:
  1. What is agent-toolkit? The answer to the same question in §18, word for word (read from
     `src/data/faq.ts`), with Engineering in the Age of AI linking `/about/`. Then
     two bullets, bold lead + muted detail:
     - **A skill** is a set of instructions in a Markdown file. Your agent loads it when you type
       its command, for example /refine-ticket, or when your task calls for it.
     - **A rule** is an instruction file that loads into every session. That is why the rules are
       opt-in: you install only the ones you want.
  2. Install with one command. Line: Clone the repository and run its installer: Then the install
     box of the skill pages (the §1 command, `copy` button). Then: The installer links every skill
     into your agent's skills folder, so the skills are available in all your projects.
  3. Check that it works. Start a new session and type `/`. The skills are now among the commands,
     for example /fetch-ticket and /explain-in-simple-language.
  4. Stay up to date. On agent harnesses such as Claude Code, the installer also adds a hook, a
     command that runs when a session starts. Once a day, the hook pulls the repo and
     reruns your install, so your skills and rules stay up to date. Second paragraph:
     `./install.sh --no-auto-update` turns the hook off, and the installer remembers your
     choice. `./install.sh --auto-update` turns it back on.
     Link (new tab, the toolkit's `docs/auto-update.md`): How the daily update works, and how to
     set it up for other agents →
  5. Add the opt-in rules. A rule loads into every session and changes how your agent works on
     every task. So `./install.sh` leaves the rules out, and you add them yourself. Second
     paragraph: To get them all, run `./install-opinionated-rules.sh` in the agent-toolkit folder.
     You can also pick only the ones you want. Link (same tab): [See the opinionated rules
     →](`/rules/`)
  6. Other ways to install (`id="other-ways"`). Four bullets, each a mono blue link (new tab, the
     four URLs of the §1 hero line) and a muted line:
     - agentwheel installs the skills and the rules together, for several agents at once.
     - skills.sh installs the skills with `npx skills add eai-org/agent-toolkit`. To install one
       skill alone, copy the command from that skill's page.
     - Claude Code plugin installs all the skills together from the plugin marketplace. You then
       type each skill as `/agent-toolkit:<skill>`.
     - README holds the full install instructions.
  7. Where to go next. Three bullets, each a mono blue link (same tab) and a muted line:
     - [Core principles →](`/core-principles/`) the six ideas behind every skill, and why this is
       a toolkit, not a framework.
     - [Task workflow →](`/task-workflow/`) the skills that take a bug fix or a new feature from
       ticket to reviewed code.
     - [All skills →](`/skills/`) every skill on one page, group by group.

## 20. Core principles page (2026-12-29)

- Page `/core-principles/`, title `Core principles · agent-toolkit`; meta description `The six
  ideas behind every agent-toolkit skill, from a sharp context window to a human in the loop, and
  why it is a toolkit, not a framework.` No demo. In `llms.txt` after Getting started.
- h1 `Core principles`, h2 `Core ideas behind every skill`; intro (muted): Every skill in the
  toolkit follows the same six ideas. This page explains each one and names the skills that apply
  it.
- One section per idea, from `src/data/principles.ts`: the §3 name as h2, its paragraphs (muted,
  skill names linked), the muted label `In the toolkit` over its skills as chips linking their
  pages, then its article link (mono blue, new tab) where §3 has one:
  1. Keep the context window sharp
     - An agent reasons best in the first part of its context window, and its answers get worse well
       before the window is full. Much of that first part is often used up before you even type:
       governing docs like AGENTS.md, skill descriptions, MCP server instructions and auto-loaded
       memory all load at startup.
     - So every skill in the toolkit does one job, and loads only the instructions that job needs.
       /compact-skill-creator and /compact-docs-writer keep your own skills and governing docs just
       as compact. /context-checkup checks what auto-loads into every session and suggests how to
       optimize it. /memory-doctor moves what your agent saved in its memory to a place you control,
       or archives it.
     - In the toolkit: context-checkup · memory-doctor · compact-skill-creator · compact-docs-writer
     - Link: [Read "Keep your AI agent's context window sharp"
       →](https://medium.com/engineering-in-the-age-of-ai/keep-your-ai-agents-context-window-sharp-7255d83a8949)
  2. Offload to files, pick up fresh
     - The longer a session runs, the more the agent loses focus. So the toolkit splits a task into
       phases. Each phase saves its result to a Markdown file, and a fresh session picks that file
       up with a clean context.
     - /refine-ticket saves the requirements in REQUIREMENTS.md, /create-implementation-plan turns
       them into PLAN.md, and /handover writes your PR description into HANDOVER.md. Before the next
       phase starts, /harden-artifact can check the requirements or the plan in a fresh session.
     - The same idea works outside the task workflow. /prepare-prompt writes the prompt that hands
       your work to a new session, and /ensure-self-contained-doc makes sure a document holds
       everything a fresh session needs.
     - The thinking is saved separately from the code. If the implementation goes wrong, you throw
       it away and restart from PLAN.md, which you can adjust first.
     - In the toolkit: refine-ticket · create-implementation-plan · handover · harden-artifact ·
       prepare-prompt · ensure-self-contained-doc
     - Link: [Read "The Refine-Plan-Act-Consolidate pattern for agentic engineering"
       →](https://medium.com/engineering-in-the-age-of-ai/the-refine-plan-act-pattern-for-agentic-ai-coding-59ee013e4427)
  3. Human in the loop
     - The agent recommends, and you decide. A skill that changes something, such as your docs, your
       memory or another skill, shows you the change first and waits for your go-ahead.
     - You can only decide on what you understand. So the skills word their questions and
       explanations with /explain-in-simple-language, to be clear on the first read.
     - Code reviews work the same way. /refine-pr-review goes through the feedback on your PR with
       you, comment by comment, and you make the call on each one. /maintainer-review posts nothing
       without your go-ahead. /self-improve shows every edit to a skill or doc as a diff, and
       applies it only when you approve.
     - In the toolkit: explain-in-simple-language · refine-pr-review · maintainer-review ·
       self-improve
  4. Never guess
     - When something is unclear, the agent never guesses. What the code can answer, the agent looks
       up in the code. What only you can decide, it asks you, one question at a time, each with a
       recommended answer.
     - /refine-ticket and /create-implementation-plan both work this way: they read the code first,
       settle the open decisions with you, and only then save the requirements or the plan. This way
       you catch a wrong assumption in REQUIREMENTS.md, before any code is written.
     - /grill-me brings the same interview to any plan, design or idea of yours.
     - In the toolkit: grill-me · refine-ticket · create-implementation-plan
  5. Agents learn from their own mistakes
     - When you correct your agent, the lesson lasts only until the session ends. The next session
       makes the same mistake again, unless the lesson is saved in a file the agent reads.
     - /self-improve finds the skill, rule or doc behind the mistake and proposes a compact edit
       that would have prevented it. Nothing changes until you approve the edit.
     - Review findings become lessons the same way. /refine-pr-review and /self-review offer to save
       the lesson behind a finding you accepted, and /extract-pr-review-rules collects the
       conventions your reviewers enforce in their PR comments.
     - The lessons go into files your team controls, such as project docs, skills and rules. So one
       person's correction improves the agent for the whole team.
     - In the toolkit: self-improve · extract-pr-review-rules · refine-pr-review · self-review
     - Link: [Read "My approach to agentic skills"
       →](https://medium.com/engineering-in-the-age-of-ai/my-approach-to-agentic-skills-e08dc6c0d1cd)
  6. Versatile by design
     - The toolkit was built while working across projects and teams with different tech stacks,
       ticket trackers and levels of AI adoption. A tool that works in only one of them is useless
       in the others, so every skill has to work in any project and with any agent.
     - No skill is tied to one product. /fetch-ticket downloads a ticket from Jira, GitHub, Azure
       DevOps or a similar tracker, and /fetch-pr-review collects the comments on your pull request
       in the same way. /agentify-project sets up a project for whichever agents your team uses.
     - It works for a team as well as for one person. With /use-conversational-language, the PR
       comments and commit messages your agent drafts read as if you typed them, which matters in a
       team where not everyone works with AI.
     - In the toolkit: fetch-ticket · fetch-pr-review · agentify-project ·
       use-conversational-language
- Last section, h2 `A toolkit, not a framework` (`id="a-toolkit-not-a-framework"`): the §4 intro
  and comparison panels, then (muted): With agent-toolkit you always know what loaded into your
  agent's context, and why. In return you have to know your toolkit, and that starts with
  installing only the parts you have checked yourself.

## 21. Opinionated rules page (2026-12-29)

- Page `/rules/`, title `Opinionated rules · agent-toolkit`; meta description `The opt-in rules of
  agent-toolkit. A rule applies in every session, so you choose which ones to install: all with one
  script, or one by one.` No demo. In `llms.txt` after the catalogue.
- h1 `Opinionated rules`, h2 `Opt-in rules that apply in every session`; intro, three muted
  paragraphs, commands as code chips:
  1. A skill loads only when it's needed. A rule, once installed, loads into every session and
     shapes every task your agent works on. That is why the rules are opt-in: `./install.sh`
     leaves them out, and you choose the ones you want.
  2. To get them all, run `./install-opinionated-rules.sh` in the agent-toolkit folder you cloned.
     To get only some, link the rule files you want by hand. Link (mono blue, new tab, the
     toolkit's `docs/install-rules.md`): How to install the rules →
  3. The script puts the rules in a folder that your agent loads by itself at the start of every
     session. Such a folder is mostly a Claude Code feature: with an agent that has none, only the
     skills apply.
- Rows, one per toolkit rule in toolkit order, the use-my-mothertongue snippet last: name link (to
  the rule's block on its group page, else to its file on GitHub), muted line with its skill names
  linked, `Read the rule →` only for a rule placed on a group page. Lines are in
  `src/data/catalogue.ts`; a rule with none shows its frontmatter description, sanitized.

Rule lines:

| rule | line |
|---|---|
| compact-governing-docs | every edit to a skill or governing doc goes through /compact-skill-creator or /compact-docs-writer first |
| git-read-only-by-default | no commits, pushes or resets unless you explicitly ask for them |
| no-ai-attribution | no AI co-author, session link or "generated with" footer in your commits and pull requests |
| no-nonsense-comments | only the code comments a future reader needs, none that restate the code or mention your session |
| plans-directory | every session saves its planning documents to the same place: one folder per task in the project's planning directory, .agents/plans/ by default |
| read-other-repos-governing-docs | before the agent edits another repo, it reads and follows that repo's AGENTS.md or CLAUDE.md, since those load on their own only in the project you're working in |
| self-contained-docs | planning docs and prompts written for a fresh session carry everything that session needs and nothing more |
| self-improve-on-correction | when you correct the agent on something a skill or governing doc covers, it offers to capture the lesson with /self-improve |
| write-realistic-texts | applies /use-conversational-language to texts that should read as if you typed them, like PR comments and commit messages, and shows you the wording before anything is posted |
| write-simple-explanations | applies /explain-in-simple-language whenever the agent asks you a question, explains something, gives you a recap or writes a document people read, like a ticket review or test steps |
| use-my-mothertongue | a rule you copy and fill in yourself: your agent talks to you in your own language, while everything it writes into the project stays in English |

## 22. Docs sidebar (2026-12-29)

On every page it lists; layout in `website.DESIGN.md`. Labels are written as below; CSS shows the
section and phase titles in capitals. The entry of the current page is plain text, not a link.

- Start here: Getting started (`/getting-started/`) · Core principles (`/core-principles/`) · FAQ
  (`/faq/`)
- Skills: All skills (`/skills/`), then one group per §2b card under its kicker, linking its page
  and folding its skills (bare names, each linking its skill page): Task workflow · PR reviews ·
  Fresh eyes review · Context & memory · Skill & doc authoring · Talking to humans · Productivity.
  Last, Miscellaneous (no page): the toolkit skills in no group, such as run-nx-checks.
- Task workflow lists its skills under the phase titles of §5: Ticket (fetch-ticket,
  attach-to-ticket) · Refine (refine-ticket, harden-artifact) · Plan (create-implementation-plan,
  harden-artifact) · Act (split-plan-tasks, execute-plan-tasks) · Consolidate (self-review,
  handover) · Any time (create-manual-test-instructions, review-ticket, verify-understanding,
  check-ticket-implementation, ensure-self-contained-doc).
- Rules: Opinionated rules (`/rules/`)
- Bar under the nav below 1024px, closed: the entry's parent, `›`, the page. A page goes under its
  section title (`Start here › Getting started`, `Skills › All skills`, `Skills › Task workflow`,
  `Rules › Opinionated rules`), a skill under its home group (`Task workflow › refine-ticket`,
  `Fresh eyes review › self-review`, `Miscellaneous › run-nx-checks`).
