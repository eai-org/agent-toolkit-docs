# DECISIONS: agent-toolkit website

Outcome of the brainstorm/grilling session between Francesco and Claude (2026-07-26). This doc is
the complete, self-contained record of the decisions: it fully supersedes
`WEBSITE-BRAINSTORM-INPUT.md` (historical input, no need to read it). One companion input is
required for building: `agent-toolkit-site-reference.html` — an HTML conversion of Francesco's
conference deck, the reference for the visual identity (design tokens in `:root`, authoritative
if this doc's token list ever diverges — font stacks excepted, see Design direction) and a source
for section copy. Note: both that file and
this doc live in `.agents/plans/website/` of the agent-toolkit checkout, which is gitignored
(`.agents/plans/**`) — they exist only locally. When creating the agent-toolkit-docs repo, copy
both into its planning directory so they are versioned and available to fresh sessions. Design
(`website.DESIGN.md`) and copy (`website.COPY.md`) are approved; next step: implementation plan,
then build.

## Goal and audience

Marketing site for agent-toolkit (github.com/eai-org/agent-toolkit), with a docs part since
2026-12-29: three intro pages and a sidebar on every inner page it lists. Single job: a developer
who uses AI coding agents (Claude Code, OpenCode, Copilot, Codex, ...) understands the toolkit's
value within a minute and installs it or stars the repo. Insight driving the design: developers
converted at a live presentation (narrative + a few demos), not via README/articles. The site
replicates that: short texts, icons, animated terminal demos. Never long prose.

## Site structure

Scope update (2026-07-31; one page per skill since 2026-12-21): a homepage overview (hero, problem,
seven-card group grid, principles, philosophy, rules, feedback) routes into seven category pages —
`/task-workflow`, `/pr-review-assistants`, `/fresh-eyes-review`, `/context-hygiene`,
`/skills-docs-authoring`, `/talking-to-humans`, `/productivity` — and every toolkit skill has its
own page at `/skills/<name>/`. A category page introduces its skills, links each to its page and
keeps its rule blocks; a skill page holds the skill's text, demo and links, plus what the build
reads from the toolkit: what it needs, what uses it, its install command (layouts in
`website.DESIGN.md`, copy in `website.COPY.md` §14). A category page ends with a "Keep going" footer
linking the next two groups, the homepage grid and the `/skills/` catalogue. The site's visible copy
says "groups"; "category" in these docs means the same thing. `/pr-review-assistants` covers the
three §6 skills plus maintainer-review (added 2026-10-09; decided the same day, it stays there for
good) and extract-pr-review-rules (2026-12-21). The ticket-review skills went to `/task-workflow`
instead: review-ticket (2026-08-05) and check-ticket-implementation (2026-08-07), under "Extra
workflow skills", both closer to a developer's own task than to reviewing a PR. The catalogue
shipped at `/skills/` (2026-10-10); `/rules/` and `/core-principles/` (planned as `/core-concepts`)
shipped on 2026-12-29 with `/getting-started/` and the docs sidebar (entry below). Approved block
order and copy: `website.COPY.md`; skeleton: `website.DESIGN.md`.

2026-10-22: the homepage skills chain ("How they fit together", added 2026-10-10) was removed as too chaotic for the homepage; the sequence lives on `/task-workflow` and in the README relationship graph.

2026-08-03: `/about` added alongside the group pages, linked from the nav on every page. It
introduces Engineering in the Age of AI (the community behind the toolkit), links its Medium
publication, Discord server and LinkedIn page, and closes on the MIT free-software blurb
(copy in `website.COPY.md` §15, layout in `website.DESIGN.md`).

2026-10-09 (Francesco): /conversational-language became "Talking to humans" at /talking-to-humans, the README group of the same name, with both its skills: use-conversational-language for texts that go out under your name, explain-in-simple-language for the agent's own explanations, plus the write-realistic-texts, no-nonsense-comments and write-simple-explanations rules. The site is live, so the old URL redirects (see Tech).

2026-10-10: on /talking-to-humans the voice subsection comes first, as the page's flagship and the hero demo's skill. A default; swapping the two subsections is a block move with no copy change.

2026-10-09: the toolkit README groups skills by what they are, the site groups them by the
situation the visitor is in. Membership is kept in the `skills` and `rules` arrays of
`src/data/groups.ts`: a skill or rule sits in one category at most.

2026-12-21, skill pages:

- Every toolkit skill has one page, `/skills/<name>/`, in a category or not. The URL holds no
  category (the request asked for `/<category>/<name>`), so a skill keeps its URL when it changes
  category. `/skills/` stays the catalogue.
- A category page links each of its skills with a row whose link carries `id="<skill>"`, so old
  `/<category>/#<skill>` links still land. `/task-workflow/#grill-me` and
  `/task-workflow/#prepare-prompt` land at the top of the page: both skills moved to Productivity.
  `/task-workflow/#fresh-eyes-review` lands on the Consolidate line that links its page.
- No rule gets a page. Each of the 8 placed rules keeps its block or bullet, text and `id` on its
  category page (a rule block or bullet renders a GitHub `Read the rule →` link); the others are
  listed in the table's "no category" row.
- Wherever a text names a skill, the name links its page. Not linked: the name on its own page,
  titles and headings, a demo, text meant to be copied (inside `<code>`), `<meta>` content, and a
  category's slug inside a link to that category ("Open /fresh-eyes-review"). No link of the
  form `/<category>/#<skill>` remains.
- "Needs" (every skill reachable through `requires`, at any depth), "Used by" (direct users,
  skills then rules) and the install command come from the toolkit's `openpack.json` at build
  time; an empty list is left out with its heading. The relations `openpack.json` does not hold
  (what to run before or after) are worded in the skill texts.
- Text storage: one hand-written Astro component per skill, `src/components/skills/<name>.astro`,
  picked up with `import.meta.glob`; demo and extra links in `src/data/skill-pages.ts`. No MDX,
  no new dependency.
- Leading skill, whose demo plays on the category page and on its own page: task-workflow
  refine-ticket (where RPAC's idea shows), pr-review-assistants refine-pr-review (its recording
  covers the whole incoming review, fetch included), fresh-eyes-review fresh-eyes-review (the
  category is named after it), context-hygiene context-checkup (it measures what loads and
  points to the other two), skills-docs-authoring self-improve (the other skills hand their
  lessons to it). None for talking-to-humans (two skills of equal weight) and productivity
  (three unrelated tools).
- Productivity (`/productivity`, last in `GROUPS`, orange: blue and purple would sit next to a
  card of the same colour, and orange's other card, PR reviews, is the farthest away) holds
  grill-me, prepare-prompt and generate-lessons, the skills tied to no task.
- Task workflow: the phase sections and their ids (`ticket`, `refine`, `plan`, `act`,
  `consolidate`, `extra`) stay, each a short text plus the rows of its skills. split-plan-tasks
  moved from Plan to Act, to match the strip. Since 2026-12-29 the rows come from
  `WORKFLOW_SECTIONS` in `src/data/workflow.ts`, the section list the docs sidebar shares.
- The main path of the workflow lives in `src/data/workflow.ts` (`RPAC`): Ticket fetch-ticket;
  Refine refine-ticket, harden-artifact (2026-12-29); Plan create-implementation-plan,
  harden-artifact; Act split-plan-tasks, execute-plan-tasks; Consolidate self-review, handover.
  Their pages show the flow strip with every phase of the skill marked (Refine and Plan on
  harden-artifact), below the text and demo so a phone does not open on five stacked boxes, and
  all but handover end on "Next step": the next skill on the path. harden-artifact's next step is
  split-plan-tasks, like create-implementation-plan's.
- Removed, with the reason: the skill blocks on the group pages (each text moved to its skill
  page; the page keeps a row per skill); the jump list on `/task-workflow/` (the strip and the
  short phase sections do its job); the fresh-eyes-review cross-link block there (now the first
  sentence of Consolidate, which links self-review and the Fresh eyes review page). "More than a
  code reviewer" moved from `/fresh-eyes-review` to the fresh-eyes-review skill page.
- A skill the toolkit renames gets a redirect from its old page (rule in `AGENTS.md`); none was
  needed yet. A renamed skill the site's data names nowhere changes URL with no redirect.

2026-12-29, docs sidebar and intro pages (Francesco's decisions, each with its reason):

- One change delivers the sidebar and three pages, `/getting-started/`, `/core-principles/` and
  `/rules/`: he wants the sidebar "fully functional, including nice intro pages", in one go. A
  page has the sidebar exactly when the sidebar lists it, so the homepage, `/about` and the 404
  page have none.
- The tree: `Start here` (Getting started, Core principles, FAQ), `Skills` (All skills, the
  groups, Miscellaneous), `Rules` (Opinionated rules). A group goes by its short name, the
  `kicker`: every skill page shows it above its title, and a newcomer does not know "RPAC" yet.
  No rule is listed, since a rule has no page to open. No About us: it is about the community,
  and the nav links it from every page. No entry opens a homepage section: the homepage has no
  sidebar, so the click would make it disappear.
- `Miscellaneous` holds the toolkit skills that sit in no group. It is generated, so a new
  toolkit skill shows there until it is placed, and it does not show when every skill is placed.
  It has no page: its name only folds it.
- Task workflow shows its phase titles between its skills, and a skill sits under every phase
  that uses it: harden-artifact under Refine and Plan, self-review under Consolidate and in its
  home group Fresh eyes review. The group is a map of the workflow, which the toolkit README
  describes as "refine it, harden it, plan it, harden it again". Only these phases may repeat a
  skill. The titles are grey because colour marks only the current page.
- One group is open at a time: opening every group that lists self-review unfolded Task workflow
  for a visitor who clicked it in Fresh eyes review. The group they clicked in stays open.
- No "optional" mark on the two Act skills, to keep it simple. Francesco may come back to it.
- Below 1024px the sidebar is a folding bar under the nav, a `<details>` that is not sticky. It
  needs no JavaScript, the nav has no free place for a menu button on phones, and phones are
  where a visitor from a search lands.
- "Keep going", "More in <group>", "Next step" and the back arrow stay: on a phone the tree sits
  folded at the top, so these are the links in reach at the end of a page.
- No "previous" and "next" links: a "next" in sidebar order would contradict "Next step" (on
  fetch-ticket that is refine-ticket, the sidebar order says attach-to-ticket).
- Nav: `Docs`, to `/getting-started/`, replaces `Skills`. It tells a first-time visitor that
  documentation exists and starts them at the beginning, and it is shorter. The catalogue stays
  one click away on every page with the sidebar, the homepage and the 404 page link it in their
  text, and from `/about` it is two clicks away, through `Docs` (accepted).
- The entry of the current page is plain text, not a link: the site's rule for a skill's name on
  its own page, applied to every entry.
- A page renders the tree twice, in the column and in the small-screen bar: CSS cannot force one
  `<details>` open in every browser, and no script may be needed.
- The `<noscript>` line of `Base.astro` sits above `<title>`, which keeps the stylesheet links in
  `<head>`. The script that brings the current entry into view needs the styles, and a page shown
  before its styles load would show the tree twice.
- `/rules/` takes over the rules list of `/skills/`, since every sidebar entry must be a page of
  its own. `/skills/` is skills only and keeps one line with `id="rules"` that links `/rules/`.
- "What is agent-toolkit?" opens Getting started: a page of its own would be thin. It says what a
  skill and a rule are, which no page did.
- `/core-principles/` keeps the homepage's six idea names, not the five pillar names of
  `docs/core-philosophy.md`. An idea gets an article link only when the homepage ties one to it.
- The install button still opens `/#install`; "Other ways to install" on the skill pages and the
  FAQ's install link open `/getting-started/`.
- The diagrams choose their layout from their column's width, not the window's: beside the
  sidebar the column is narrower than 60rem in windows from 1024 to 1263px.
- Out of scope: search and an "on this page" list.

Pages:

| Page | Content | Skills | Rule blocks |
|---|---|---|---|
| `/getting-started/` (2026-12-29) | What agent-toolkit is, with what a skill and a rule are; install with one command; check that it works; the daily update; the opt-in rules; the other ways to install; where to go next. No demo | none | none |
| `/core-principles/` (2026-12-29, planned as `/core-concepts`) | The homepage's six ideas, each with a few lines, the skills that apply it and, for three of them, the article the homepage links; then "A toolkit, not a framework". NOT a render of `docs/core-philosophy.md` (that doc is agent-facing source material informing the copy; llms.txt opens with it, followed by a generated skills, rules, install and pages index) | linked per idea | none |
| `/task-workflow` | RPAC flagship: intro, flow strip, a section per phase with the rows of its skills, the refine-ticket demo, the "Execute the plan" block with its demo, the rule block, the workflow band section (2026-12-21) | Ticket: fetch-ticket, attach-to-ticket; Refine: refine-ticket, harden-artifact (2026-12-29); Plan: create-implementation-plan, harden-artifact (2026-10-07); Act: split-plan-tasks, execute-plan-tasks (2026-10-07: the step-by-step Act option; the plain "Execute the plan" prompt stays the default Act path); Consolidate: handover; Extra workflow skills: create-manual-test-instructions, review-ticket (2026-08-05), verify-understanding (2026-10-09), check-ticket-implementation (2026-08-07), ensure-self-contained-doc (2026-11-23). In `GROUPS` order: fetch-ticket, attach-to-ticket, refine-ticket, create-implementation-plan, harden-artifact, split-plan-tasks, execute-plan-tasks, handover, then the five extra ones | plans-directory (2026-10-09), before the workflow band section |
| `/pr-review-assistants` | Incoming PR, reviewing others' code, deciding the merge: intro, the refine-pr-review demo, rows | fetch-pr-review, refine-pr-review, extract-pr-review-rules (2026-12-21), review-code-assistant, maintainer-review (2026-10-09) | none |
| `/fresh-eyes-review` | Separate concept: validating your own work with a clean context. Intro with the flow diagram, the fresh-eyes-review demo, rows | fresh-eyes-review, self-review (2026-10-09) | none |
| `/talking-to-humans` (redirect from `/conversational-language`, 2026-10-09) | Proven crowd favorite: two subsections, each with its intro and its skill row, then the rule blocks under one heading. No demo | use-conversational-language, explain-in-simple-language | write-realistic-texts, no-nonsense-comments, write-simple-explanations |
| `/context-hygiene` | Keep your context sharp: intro, the context-checkup demo, rows | context-checkup, memory-doctor, agentify-project | none |
| `/skills-docs-authoring` | Get the best out of your AI agents: intro, the self-improve demo, rows, rule bullets | compact-docs-writer, compact-skill-creator, self-improve | compact-governing-docs, read-other-repos-governing-docs (2026-10-10), self-contained-docs, self-improve-on-correction |
| `/productivity` (2026-12-21) | Brainstorm, hand off and learn: intro, rows. No demo | grill-me, prepare-prompt, generate-lessons | none |
| `/skills/<name>/` (2026-12-21) | One page per toolkit skill, generated: category, name, catalogue line, text, demo, links, flow strip (workflow skills), "Needs", "Used by", install command, the category's other skills, "Next step" | the skill itself | none |
| `/rules/` (2026-12-29) | The full rules list, clearly framed as opt-in: an intro with the install script, a row per toolkit rule, the use-my-mothertongue snippet row. Adapted pattern: a row links the rule's block on its category page, or its rule file (rules have no SKILL.md). No demo yet; one that shows a rule steering behavior, e.g. git-read-only-by-default declining an unrequested push and asking for explicit confirmation, stays a possible later addition | none | none |
| `/skills/` (catalogue) | Every skill on one page, each linking its page; skills only since 2026-12-29, with one closing line that carries `id="rules"` and links `/rules/`. Names, links and placement come from the toolkit files and the `GROUPS` arrays at every build; lines are hand-written in `src/data/catalogue.ts`, with the sanitized frontmatter description as fallback | none | none |
| no category | In no category | run-nx-checks: its own page, and a row under "Miscellaneous" in the catalogue and in the sidebar (2026-12-29), tagged "Nx workspaces only"; off the group pages since 2026-07-28, catalogue home decided 2026-10-09 | git-read-only-by-default, no-ai-attribution: homepage Rules examples and the `/rules/` list; use-my-mothertongue snippet (`docs/use-my-mothertongue-rule.md`, not a rule file): homepage Rules line and the `/rules/` snippet row |

Dates mark when a placement was decided. Members are listed in page order. "Rule blocks" covers rule bullets with a `Read the rule` link.

run-nx-checks is the one stack-specific skill (Nx workspaces). Decision 2026-12-21, replacing
the one of 2026-10-10: it has a page with its own text like every skill, tagged "Nx workspaces
only" there and on its row in the catalogue's "Miscellaneous" section; it stays in no
category, and the site's project-agnostic claims stay as they are.
verify-understanding was parked as catalog only, no marketing section, on 2026-08-07 (a
teach-back conversation, no file, thought not to sell in the demo format); decision 2026-10-09: it
is shown on /task-workflow with a teach-back demo (lineup 21).

Category and skill pages follow the same pattern as the homepage sections, one level deeper: short
marketing text, a terminal demo where there is one, links to the SKILL.md on GitHub (`/rules/`: a
rule's row links its block on a category page when it has one, else its rule file) and to the
install options: a skill page links the other ways to install on `/getting-started/`. Same visual
language everywhere; never long prose.

2026-10-10, reworked 2026-12-21: the /task-workflow flow strip is the page's map. A box is no
longer one big link: its phase title links the phase section on `/task-workflow/`, and the skill
commands in it (written as typed) link their skill pages.

Diagrams (2026-12-21): five skill pages carry a diagram inside their text, where the skill is a
hand-over between sessions: fresh-eyes-review, self-review, harden-artifact,
ensure-self-contained-doc and execute-plan-tasks. HTML and CSS, with `FlowStrip.astro` for a
straight flow and `FreshEyesFlow.astro` reused on fresh-eyes-review; an inline SVG only as
`aria-hidden` decoration; never a script, an image file or an embed such as Excalidraw (layout and
the reason per page in `website.DESIGN.md`).

## Demos

- No manual recording, ever. Demos are generated: a committed structured spec file (YAML or
  similar, one per demo) is compiled by a small build script into an asciinema `.cast` file
  (JSON-lines of timed output events — per-character typing, seeded jitter, ANSI colors).
- Site embeds asciinema-player (crisp text, pausable, copy-pasteable). CI renders a README gif
  from the same cast via `agg`; README references the gif by URL on the deployed site (no
  binaries in git).
- Content is realistic, not real: written from scratch or distilled from a real session on
  request ("that exchange would make a good demo → generate a spec for page X"). Faithful to
  actual skill behavior, no invented capabilities.
- Look: generic agent TUI (prompt, spinner, skill output, questions with recommendations) — no
  agent-branded chrome, but Claude Code-adjacent palette/feel for familiarity. Simplicity and
  elegance over 1:1 mimicry.
- Hero demo: use-conversational-language (before/after of an AI-sounding vs human PR reply) —
  graspable in seconds with zero context. /task-workflow carries the refine-ticket
  grilling demo (one question at a time, each with a recommendation).
- Demos: the hero plays on the homepage, a skill's demo on that skill's page, and a category
  page plays the demo of its leading skill, if it has one. `10-execute-plan` shows no skill and
  plays on `/task-workflow`. `03-pr-review` plays on the refine-pr-review page and
  `07-explain-refactor` on the use-conversational-language page (lineup in `website.DESIGN.md`,
  scripts in `website.COPY.md`).
- Every skill has a demo (2026-12-21): specs 27 to 34 give one to attach-to-ticket,
  fetch-pr-review, extract-pr-review-rules, ensure-self-contained-doc, grill-me, prepare-prompt,
  generate-lessons and run-nx-checks, each showing only what its `SKILL.md` does (a skill that
  prints no next command, like ensure-self-contained-doc, ends without one).
- Workflow band (2026-12-21): a section on `/task-workflow` (`#workflow-band`), no skill page and
  no cast. The band is Claude Code interface above the prompt, with buttons and a side pane; a
  spec only shows typed input, spinners, agent output and options, so a recording would pass it
  off as agent output. A static two-row HTML figure copied from the band's source
  (`workflow-band/ui/band.tsx`, `ui/status.ts`, the RPAC step labels) shows it instead.

## Tech

- Astro + TypeScript, static-first, zero JS by default (players enhance progressively).
- Tailwind (v4, CSS-first config) on the deck design tokens: `--bg #0D1117`, `--panel #161B22`,
  `--panel-2 #1C2128` (chips), `--border #30363D`, `--text #E6EDF3`, `--muted #8B949E`,
  `--green #3FB950`, `--blue #58A6FF`, `--orange #D29922`, `--purple #BC8CFF`,
  `--pink #F97583`, `--radius 10px`. GitHub-dark palette, terminal-green accent, monospace
  accents. Since the 2026-08 theme work each color is a `light-dark()` pair — these deck values
  are the dark side, paired with GitHub-light counterparts, toggle in the nav
  (details in `website.DESIGN.md`). Font stacks modernized in the design session, superseding
  the deck's Courier New/Arial:
  mono `ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace`, sans
  `system-ui, -apple-system, "Segoe UI", Arial, sans-serif`. The reference HTML's `:root` is
  authoritative if it and this list diverge, except the font stacks, where this list wins.
- Icons: Lucide (MIT, thin stroke, fits the dark terminal aesthetic), inlined as SVG at build
  time — no icon font, no runtime JS. Per-concept picks made during build.
- Lives in its own repo, github.com/eai-org/agent-toolkit-docs (to be created), not inside
  agent-toolkit and deliberately not named `eai-org.github.io` (org root URL stays unclaimed for
  now). Rationale:
  the toolkit repo stays pure markdown/shell with zero dependencies — no npm lockfile,
  Dependabot churn, or site commits in its history. The same-repo advantages proved weak on
  inspection: the catalogue list is built from the toolkit so atomic PRs rarely matter, stars go to the toolkit
  regardless, and drift-proofing survives the split (next bullet).
- The site build checks out agent-toolkit (public repo, `actions/checkout` with `repository:`
  param, no token needed) and reads `skills/**`, `rules/**`, and `docs/core-philosophy.md` from
  that checkout — the catalogue list and llms.txt always come from the real files (lines are checked by a fingerprint warning, not generated). Rebuilds trigger on:
  push to the site repo, nightly cron, and `workflow_dispatch`. GitHub auto-disables scheduled
  workflows in public repos after ~60 days without repo activity, and the site repo is quiet by
  design — decided fix: the nightly workflow's last step keeps the cron alive via the GitHub API
  (keepalive-workflow style, API mode: no dummy commits, no PAT). A `repository_dispatch` hook in
  agent-toolkit for instant rebuilds stays an optional later addition.
- Deploy to GitHub Pages via Actions artifact flow (`upload-pages-artifact` + `deploy-pages`),
  no gh-pages branch.
- No committed binaries in the site repo either: casts, gifs, and social card images are build
  outputs; prefer system monospace font stacks over committed webfonts.
- URL: eai-org.github.io/agent-toolkit-docs until a custom domain lands (deferred; the plain
  project URL strengthens the case for adding one soon after launch).
- Toolkit drift policy (2026-10-09): a skill or rule name the site uses that the toolkit no
  longer has fails the tests, and with them the nightly deploy and PR previews. A toolkit skill or
  rule placed on no page, or a changed toolkit description, only warns. Name checks live in
  `tests/groups.test.ts` (group arrays by kind, duplicates, the workflow data, the page texts and
  page data, every toolkit `blob/main` href in the built pages); the description check lives in
  `tests/catalogue.test.ts`: a changed description only warns, a stale `CATALOGUE_LINES` key or a
  missing snippet doc fails. A toolkit skill with no page text only warns, and so does its name
  standing unlinked in the copy until the site's data holds it (2026-12-21). No test hardcodes
  what the toolkit can change on its own: the tests derive it from the checkout.
- Sitemap (2026-12-21): `src/pages/sitemap.xml.ts`, a hand-written endpoint in place of
  `@astrojs/sitemap`, lists exactly the content pages (homepage, Getting started, Core principles,
  category pages, catalogue, skill pages, Rules, About, FAQ), never the 404 page or a redirect stub,
  and adds no dependency. Every page links it with `<link rel="sitemap">`.
- 404 (2026-12-21): `src/pages/404.astro`, in the layout, `noindex`, linking the homepage and the
  catalogue. GitHub Pages serves the `404.html` at the root of the published artifact for the
  whole project site.
- FAQ (2026-12-21): `/faq/` (`src/pages/faq.astro`, entries in `src/data/faq.ts`) answers four
  questions (what it is, which agents, how to install, is it free), each in at most three
  sentences naming no skill. Linked from every page's footer and, since 2026-12-29, from the docs
  sidebar; not from the nav, which is full at 360px.
- JSON-LD (2026-12-21): one `SoftwareSourceCode` block in `Base.astro`, so on every layout page:
  name, site URL, repository, MIT license URL, publisher Engineering in the Age of AI; every `<`
  escaped as `\u003c`.
- Preview pictures (2026-12-21): `scripts/generate-card.ts` renders the site card plus
  `public/og/<name>.png` for every toolkit skill from `assets/skill-card.svg`: `/<name>`, its font
  size shrinking with its length so the longest name fits, a green "RPAC" kicker on the workflow
  skills. A skill page's `og:image` is its own picture; every other page keeps `social-card.png`.
- Demo text versions (2026-12-21): under every player a folded `<details class="demo-text">`,
  built from the spec at build time, holds the demo as text without JS: each input with its skill
  command, each output in its colour, each options list with its recommended mark. Spinners are
  left out: they are progress, not content.
- Redirects (2026-10-10): GitHub Pages has no server-side redirects, so a renamed page keeps its old URL through Astro redirects in astro.config.mjs, a stub with a 0-second meta refresh, noindex and a canonical. Astro 5 leaves the base off redirect targets, so the target is built from the SITE_BASE base, never hardcoded. In use: /conversational-language → /talking-to-humans/.

## Design direction

Settled in the 2026-07-26 design session:

- Deck as DNA: the deck's tokens, components (chips, panels, terminals, kickers) and voice are the
  identity; layout language, type scale, hero and motion are designed natively for a scrolling
  marketing site rather than copied from the slides.
- Font stacks: modern system stacks (see Tech); role structure unchanged — mono for
  display/accents/terminals, sans for body.
- Navigation: minimal top bar — wordmark (← back arrow prefix on group pages), theme toggle, `Docs`
  (to `/getting-started/`, in place of `Skills` since 2026-12-29) and `About us` page links, GitHub
  link with star count, install button anchoring to the hero install terminal from every page
  (2026-10-10). Nothing else in the bar; no hamburger or dropdowns. The pages the docs sidebar lists
  show it as a column from 1024px and as a folding bar under the nav below that (2026-12-29).
- Motion: the demo players carry all animation. Beyond them only a CSS blinking cursor in the
  hero and quiet hover states; no scroll-triggered effects.
- Layout, hero, signature element, TUI demo chrome, per-group hues, and the demo lineup are
  settled in `website.DESIGN.md` (same directory): the deck's single-column minimalism with
  agent-TUI demo players in the flow. Approved 2026-07-27; copy approved the same day in
  `website.COPY.md`. Since 2026-12-29 only the homepage, `/about` and the 404 page are that single
  column alone: every other page shows the docs sidebar beside it.
- Fresh-eyes hue (2026-10-10): pink, on its card and on the category name of its two skill pages,
  so the card never sits right under the orange PR reviews card in one color on phones. The
  orange and pink boxes of the fresh-eyes flow diagram are session roles, not the group hue.

## Copy

Short, human, non-salesy. No dashes as punctuation of any kind (literal names keep their
hyphens); straight apostrophes. Narrative follows the conference deck / core-philosophy pillars.
Concrete over abstract: name what the reader would type or see (`/create-implementation-plan`),
never a stand-in for it ("the task workflow"), and show the same command in that skill's demo.
Skill texts stop at what the reader needs to pick the skill; the mechanics stay behind the
SKILL.md link. Every text reads correctly on the page it is on, with no reference to a neighbour
("the skill above", "on this page").
The hero install block covers the three channels: the `install.sh` one-liner, a muted line
disclosing the daily Claude Code update hook and its `--no-auto-update` opt-out, and one link line
to skills.sh and the Claude Code plugin marketplace (plus the README install section).

Text check (2026-12-21): every text of the site (pages, catalogue lines, skill texts, demo specs)
was read against the toolkit's `explain-in-simple-language`, with `use-conversational-language`
only to remove what sounds AI-written. The wording changed, the claims did not, except where a
`SKILL.md` contradicted one. Left as they were: text shown word for word from the toolkit, the
pink demo replies, and the fresh-eyes-review copy Francesco worded himself (`website.COPY.md`
§7). A skill text never opens with the first five words of its catalogue line (tested), so the
text adds to the line above it.

Readability pass (2026-12-29, Francesco): the pages should read like proper documentation, friendly
and easy, without cryptic AI-sounding sentences.

- Skill texts got short parts under shared headings, with bullets and numbered steps in place of
  dense paragraphs, and say what to type, when to use the skill and what comes out. The demo moved
  under `Example`, before `Related skills`.
- A change stays only where it beats the old text. Every reworded passage was compared with the old
  one by a reviewer who did not know which was new, and the old wording came back wherever it was
  better or as good.
- The fresh-eyes-review copy was in scope this once, with Francesco's OK, for changes that clearly
  help. The rule to ask him first stays.

## Marketing and measurement

- Privacy-friendly, cookie-free analytics from day one: GoatCounter (decided in the design
  session) — the marketing bet must be measurable (visits, referrers, pages).
- `llms.txt` at site root, generated at build time: `docs/core-philosophy.md` with its relative
  links rewritten to GitHub, then a generated index (2026-10-09, reshaped 2026-12-21): each skill
  as a link to its page with its catalogue line (plus its `code`), with a nested link to its
  `SKILL.md` and the toolkit description; each rule with its description; the install commands;
  the FAQ questions and answers; the site's pages, FAQ and the three docs pages included.
- Fixed sentence (2026-12-21): every page's footer says "agent-toolkit is a free, open-source
  collection of skills and rules for AI coding agents". Shortened on 2026-12-29 (Francesco): a list
  of agents at the bottom of every page looked ugly.
- Agent names: they come from the "Agent-agnostic" line of the toolkit's
  `docs/core-philosophy.md`, always as examples, never the full list. The list appears only in the
  homepage's meta description and in the FAQ answer about agents; naming one agent as a product (the
  Claude Code plugin in the install text) is fine anywhere but a page title or a category or skill
  page description. No check keeps them in step with the toolkit: reread that line when editing
  either.
- Skill page meta description (2026-12-21): "<name> is an agent-toolkit skill that <meta or
  line>.", at most 160 characters, with a `meta` in `CATALOGUE_LINES` wherever the catalogue line
  does not complete that sentence or makes it too long. A skill with no entry gets "<name> is an
  agent-toolkit skill: <first sentence of its sanitized toolkit description>."
- Pages URL added to the GitHub repo header.
- Launch promo planned with v1: dev.to crossposts, Show HN, r/ClaudeAI. Hard rule: the site is
  complete (homepage, group pages, all demos) before any promo goes out.

## Out of scope for v1

Custom domain; blog on the site (Medium stays the writing home); talk recording embed.

## Acceptance criteria

- The agent-toolkit repo is untouched by the website: no site files, dependencies, or
  site-serving workflows land in it (only the Pages URL in its README/header, the README's
  gif link to the deployed site, and later an optional dispatch hook).
- The site repo commits no binaries or build output.
- Catalogue page: a new toolkit skill appears automatically within a day via the nightly rebuild (fallback line, under "Miscellaneous" in the catalogue and the sidebar until placed), with its own page and its sitemap entry; a changed description keeps its line and raises a test warning; a name the site uses that the toolkit no longer has fails the tests (cron kept
  alive by the keepalive step). The nightly rebuild itself ships with v1 (llms.txt already
  generates from the toolkit checkout).
- A demo is (re)generated from its spec file by the build; changing a demo means editing a spec.
- Site renders with JS disabled except demo playback; responsive to mobile; visible focus;
  reduced motion respected.
- Lighthouse performance and accessibility 95+ on the deployed pages.
- Cold visitor finds the install command within one screen of the hero.
- OpenGraph/Twitter card meta, social card image (each skill page its own), JSON-LD, the fixed
  footer sentence, and correct canonical URL on every page.

## Open items (small, decide during build)

- Lucide icon picks per section (demo content is settled, see `website.COPY.md`).
