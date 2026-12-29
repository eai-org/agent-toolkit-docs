# DESIGN: agent-toolkit website

Approved visual/UX design (design session 2026-07-26/27). Companion to `website.DECISIONS.md`
(authoritative for goal, scope, pages, tech, acceptance criteria); this doc settles how the site
looks and is laid out. Approved reference mockup:
`.superpowers/brainstorm/47126-1785086001/content/homepage-v4.html` (local, gitignored — copy to
the site repo's planning directory together with the DECISIONS doc and reference HTML). All copy
shown here is draft; a dedicated text pass happens before build (see Copy status).

## Design concept

The conference deck's minimalism, plus live demos. One centered column, one idea at a time, short
texts, hairline dividers — the deck's rhythm and components untouched — with generic agent-TUI
demo players placed in the flow where the deck had screenshots. Explicitly rejected during the
session: split-pane sections, numbered section eyebrows, multi-column install grids, a
dense skeleton ("too chaotic — humans are lazy, we need simple, quick, effective").

## Visual identity

- Tokens: colors, `--radius`, spacing per DECISIONS/reference HTML. Font stacks per DECISIONS
  (modern system stacks; mono for display/kickers/terminals/links-as-commands, sans for body).
- Deck component inventory, reused as-is: kicker (mono, uppercase, tracked, accent-colored), h2,
  bullet list with `b` + muted detail span, chip, panel, quote-in-panel, terminal window with
  traffic-light dots, RPA flow strip.
- Hue per group, reusing the deck's five accents: workflow green, reviews orange, fresh-eyes
  pink, talking to humans blue, hygiene blue, authoring purple, productivity orange, rules pink. Green doubles as the
  general accent (CTAs, links-as-commands, cursor).
- Icons: one Lucide icon per section header, inlined SVG, picked at build (per DECISIONS).
- Dark and light theme (2026-08-02): every color token is a `light-dark()` pair — dark side = the
  deck palette, light side GitHub-light. The nav toggle cycles dark/light/system by setting
  `data-theme` (which sets `color-scheme`); an inline pre-paint `<head>` script restores the
  stored choice so the wrong theme never flashes; with JS off the OS preference wins. Terminal
  demos stay dark in light mode (casts bake dark ANSI colors).
- Signature element: the agent-TUI demo windows — especially the hero's two-exchange voice demo
  (stiff AI reply, then the same prompt with the skill and a human reply) — inside an otherwise
  still, deck-calm page.

## Agent-TUI demo chrome

Demos depict a Claude Code-like agent app, never a bash shell (no `$` prompts):

- Window: panel background, hairline border, radius, traffic-light dots (pink/orange/green).
- User input: bordered box on page background, `>` prefix, skill name in green
  (`> /refine-ticket 1234-users.TICKET.md`).
- Spinner line: `✻ Drafting in a human voice…` (muted).
- Agent output lines: `⏺` prefix.
- Grilling questions: numbered options, `❯` on the highlighted one, `(recommended)` in green.
- Voice before/after: two exchanges in one window — plain prompt → stiff AI answer (`⏺` pink),
  then the same prompt with the skill → spinner → human answer (`⏺` green). Never diff markers;
  the only git-style diffs are the self-improve suggested addition (green `+` on faint green)
  and the compact-docs-writer rewrite pair (pink `-` on faint red, green `+` on faint green).
- Rendered by asciinema-player from generated casts (per DECISIONS), capped at 624px
  (`--container-demo`) so terminal text stays ~14px; each loops while in view (GIF-like),
  paused offscreen, holding its finished frame for at least 3s (longer the more it printed)
  before restarting. `prefers-reduced-motion`: static first frame until play.
- Text version (2026-12-21): under every player, a folded `<details class="demo-text">` with the
  summary "Read this demo as text", capped like the player, left-aligned, mono 12px; open, a panel
  lists the demo in order: `> /skill text` with the skill in green, each output in its colour (a
  diff line uncoloured), options as a numbered list with a green `(recommended)`. No spinners.

## Layout system

- Single centered column, `max-width` ~960px, sections separated by 1px `--border` lines,
  generous vertical padding. No split panes. The homepage, `/about` and the 404 page are that
  column alone; a page the docs sidebar lists shows it beside the column (2026-12-29, see "Docs
  sidebar"). Separators sit on the inner `max-w-page` div, spanning the content column, never the
  full viewport (site-wide since the 2026-08-02 merge); only the site footer and the small-screen
  docs bar keep a full-width border.
- Footer (2026-12-21), on every page: centered, 13px muted, the fixed "what is it" sentence (sans,
  max 640px), then the mono line `agent-toolkit · MIT · FAQ`, FAQ an underlined link to `/faq/`.
- Section pattern (homepage, category and skill pages alike): kicker → heading → ≤3 short lines →
  optional panel/quote → optional demo → mono `more →` link. Never long prose.
- Only grids: principles panes (2-col), comparison (2-col), group cards (2-col on the homepage,
  3-col compact in the group-page footer). All stack on mobile like the deck's `.cols`.
- Nav: sticky minimal bar in the page column — mono green wordmark linking home (prefixed with a ←
  arrow on group pages), theme toggle, `Docs` (to `/getting-started/`, in place of `Skills` since
  2026-12-29) and `About us` links, GitHub link with star count, green install button anchoring to
  the hero install terminal from every page. Nothing else: the bar itself has no hamburger and no
  dropdowns. A page with the docs sidebar adds the folding bar under it, and from 1024px its nav is
  as wide as the sidebar block (see "Docs sidebar"). Below `md` the star count hides; below `sm` the
  wordmark, links and install button shrink to 12-13px, the page gutter is 1rem, the back arrow
  hides, GitHub is the 16px Lucide icon (`aria-label="GitHub"`) and `About us` reads `About`, so the
  bar fits 360px in one row.
- Motion: per DECISIONS — demo players only, plus CSS blinking cursor after the hero h1.
- Anchors: `html { scroll-padding-top: 4rem }`, so an in-page target stops below the sticky nav
  (2026-10-13).

## Docs sidebar (2026-12-29)

A page shows the sidebar exactly when the tree lists it: `/getting-started/`, `/core-principles/`,
`/faq/`, `/skills/`, `/rules/`, the group pages and the skill pages. `Base.astro` decides it from
the page's path (`placeOf` in `src/lib/sidebar.ts`); no page passes a prop. The layout with the
sidebar is provisional: Francesco judges it on the PR preview.

- Tree (`SidebarTree.astro`, built by `sidebarTree`): three section titles. `Start here` holds
  Getting started, Core principles and FAQ; `Skills` holds All skills, then one group per `GROUPS`
  entry under its kicker, then `Miscellaneous` when a toolkit skill sits in no group; `Rules`
  holds Opinionated rules. A group lists its skills in `GROUPS` order, each linking
  `/skills/<name>/`. Task workflow lists them under the phase titles Ticket, Refine, Plan, Act,
  Consolidate and Any time (`WORKFLOW_SECTIONS`), so harden-artifact shows under Refine and Plan,
  and self-review under Consolidate and in Fresh eyes review. No rule, no About us, no homepage
  section.
- Folding: a group is a `<details>`. One is open at load: the group whose page this is, or the
  skill's home group. A skill listed in two groups (self-review) opens the one it was clicked in
  instead: an inline script passes that group's name on in `sessionStorage`, for one page load.
  Without JavaScript the home group opens. The name is a link inside the `<summary>` (plain text
  for `Miscellaneous`, which has no page); the rest of the row, chevron included, folds the group.
- Current page: every entry of the page is a `<span aria-current="page">`, green and bold, never
  a link (two entries on harden-artifact and self-review).
- Colours: entries muted, the text colour on hover; section titles in the text colour; green only
  on the current page; no group hue. Section and phase titles share the kicker look (mono 11px,
  bold, uppercase, tracked) through `.side-title` and `.side-phase`, never the `kicker` class. A
  phase title is muted and sits with its group's skills behind a hairline, with a gap above, no
  hover style and no link. Skill names are mono 12px and wrap, never truncated. Nothing animates.
- From 1024px (`lg`): a 16rem column left of the page column, sticky under the nav (`top-14`), at
  most as tall as the window and scrolling on its own, so every entry stays reachable. Column and
  page form one centred block, `max-w-shell` (79rem: the column, the 60rem page and its 3rem of
  side padding), and the nav takes the same width. In a narrower window the page column shrinks:
  45rem at 1024px, 60rem from 1264px.
- In view: the same script sets the column's `scrollTop` when the current entry in the open group
  is below its visible part, never `scrollIntoView` (it can move the page) and never smoothly. It
  needs the styles, so the stylesheet links stay in `<head>`: the `<noscript>` line of
  `Base.astro` sits above `<title>`, because lower down Astro writes them after `</body>`.
- Below 1024px: no column. A `<details class="side-bar">` directly under the nav, in the normal
  flow and not sticky, shows where the page sits (`Task workflow › refine-ticket`: a page under
  its section title, a skill under its home group) and unfolds the same tree, pushing the page
  down. So each page renders the tree twice, one copy hidden at any width: CSS cannot force a
  `<details>` open in every browser.
- The sidebar holds no `id`, `<section>`, `class="kicker"`, `<b class="sk">` or
  `aria-current="step"`: tests scan whole pages for those.

## Homepage (approved skeleton; final copy in `website.COPY.md`)

The homepage is a compact overview (slimmed in the 2026-08-02 merge); the skill texts and their
demos live on the skill pages. Block order:

1. Hero, centered: two-exchange voice TUI demo → h1 mono `agent-toolkit` + blinking cursor →
   tagline → chips → one-line install terminal with copy button, as wide as the command (capped at the
   section width, then it scrolls sideways) → muted sans
   line disclosing the daily Claude Code update hook, with the `./install.sh --no-auto-update`
   code chip → mono line "Other ways to install:" with skills.sh, Claude Code plugin
   and README links → star line (orange ★, link to the repo).
2. The problem (pink): "Different projects, same repetitive tasks", 3 bullets, quote panel.
3. What's inside (blue, anchor `#whats-inside`): "Skills for everyday software engineering",
   seven group cards in a 2-col grid (Productivity last, orange), each linking its group page (copy in `website.COPY.md` §2b), then a muted "Looking for one skill by name?" line with an `Every skill →` link to `/skills/`.
4. Principles (green): six panes in a 2-col grid, three inline Medium links, then a
   `The principles in full →` link to `/core-principles/` (2026-12-29).
5. Philosophy (green): "A toolkit, not a framework", comparison panels, no quote, then a
   `Why we chose a toolkit →` link to `/core-principles/#a-toolkit-not-a-framework` (2026-12-29).
6. Opinionated rules (pink, short: no heading, no demo, a muted use-my-mothertongue line with
   its GitHub link after the bullets, footer link to `/rules/`, same tab).
7. Share your feedback (green, centered): kicker + one line + "Open an issue →" (GitHub issues).
8. Footer: the fixed sentence, then the mono line `agent-toolkit · MIT · FAQ` (see "Footer"
   above). No standalone install section (hero covers it, nav install button anchors to the
   hero terminal) and no credits section.

Demo players below the hero lazy-load (Lighthouse 95+ budget).

## Category pages (2026-12-21)

The seven group pages (`/task-workflow`, `/pr-review-assistants`, `/fresh-eyes-review`,
`/context-hygiene`, `/skills-docs-authoring`, `/talking-to-humans`, `/productivity`) introduce
their skills and link each to its page. In the standard shell (copy in `website.COPY.md` §14):

1. Nav (same bar, wordmark prefixed with a ← back arrow).
2. Page title: big centered mono h1, hero-style, no kicker (`PageHeader.astro`; titles in COPY
   §14).
3. Intro section, borderless: the heading as h2, intro line(s) naming the main skills as links
   (`SkillLink.astro`: blue, mono bold name with its slash, underline on hover);
   /task-workflow keeps the flow strip.
4. Lead demo (`LeadDemo.astro`), only where the category has a leading skill: a hairline
   section with a muted line linking that skill, then its demo, the one that also plays on the
   skill's page.
5. Skill rows: one hairline section with a muted `The skills in this group` label and a bullet
   list, a row per skill in `GROUPS` order (`CatalogueRow.astro`): blue mono name linking the
   skill page, the link carrying `id="<skill>"`, then the muted catalogue line, whose skill
   names are links too (`LinkedLine.astro`). No `Read the SKILL.md →` link here.
6. Rule blocks (`SkillBlock.astro`, py-10 vs the sections' py-14): mono rule name in the group
   hue, muted text, mono `Read the rule →` link to GitHub; the `<section>` carries the rule name
   as anchor id. No icons yet (open item).
7. Page-level article link where the copy defines one, as a slim closing block.
8. "Keep going" footer (`KeepGoing.astro`): the next two groups in order, wrapping, as compact
   2-col cards (kicker + one-line title, long titles swapped for their `short` stand-in; no group
   sets one), plus an `All groups →` link to the homepage grid and an `Every skill →`
   link to `/skills/`.

/task-workflow deviations (RPAC revamp 2026-08-02, phases 2026-10-13, rows 2026-12-21): the
skill rows sit in the phase sections, not in one list. A five-stage flow strip
(`RpaFlow.astro`, Consolidate purple) is the page's map: each box is a `<div class="stage">`
whose phase title links its phase section (`/task-workflow/#ticket`, `#refine`, `#plan`, `#act`,
`#consolidate`, no smooth scroll) and whose skill commands link their skill pages (mono
`<b class="file">` inside the link, file names the same without a link); the Refine box ends
like the Plan box, on `Optional: /harden-artifact checks it with fresh eyes` (2026-12-29).
Horizontal with arrows when its column is at least 56rem wide, stacked full width without arrows
in a narrower one (a container query since 2026-12-29: beside the sidebar the row needs a 1200px
window). Then the phase sections (`PhaseHeading.astro`: kicker in the stage hue + sans h2,
border-t py-10, `id` per phase), each holding its muted line, if any, and the rows of its skills,
read from `WORKFLOW_SECTIONS` in `src/data/workflow.ts`: Ticket; Refine (refine-ticket and
harden-artifact, 2026-12-29), followed by the lead demo; Plan (create-implementation-plan and
harden-artifact, whose row here keeps `id="harden-artifact"`: its Refine row has none); Act,
followed by the non-skill block "Execute the plan"
(neutral-foreground mono h3, demo 10, no GitHub link, id `execute-the-plan`) and a section with
the muted label `Or one task at a time` over the split-plan-tasks and execute-plan-tasks rows;
Consolidate, opening on one muted sentence that links self-review, with an inline
`See the fresh eyes review →` more-link to `/fresh-eyes-review/` (same tab); "Extra workflow
skills" (kicker `Any time`, muted), followed by the plans-directory rule block (mono h3); the
workflow band section (`id="workflow-band"`, kicker `Add-on`, muted, h2 `The workflow band`): a
muted paragraph, one bullet per row of the band, a muted paragraph, a static figure, then a 13px
muted credit line. The figure is a `TerminalWindow` (`max-w-demo`, left-aligned) holding plain
HTML in `text-text` (the terminal is always dark, so its text color must resolve inside it),
`role="img"` with an `aria-label`, no cast: two `<code>` flex rows that wrap on narrow
screens, as `band.tsx` lays them out. Row 1: orange `◆`, bold `RPAC`, the steps `☑ ticket ─
☑ requirements ─ ▣ plan ─ ☐ split ─ ☐ execute` (done green, current blue, to do and `─` muted),
`▶ Run plan` pushed right. Row 2: `$1.84`, then muted `last $0.31`, `182.4k tokens`,
`14 turns`, `6m 12s`, with `Expand` and `Copy` pushed right. `☑` and `▶` carry U+FE0E so they
never render as emoji. The article link follows the band section.

/skills-docs-authoring deviations (2026-08-02; each rule bullet carries `id="<rule-name>"`): the page-level article link renders in the intro
as a more-link line instead of a closing block, and a compact rules subsection sits before the
Keep-going footer — sans-serif h2, muted intro ending on a more-link to `/rules/`, bulleted mono
rule names, each with its own `Read the rule →` link.

/fresh-eyes-review deviations (revamp 2026-08-14, diagram reshaped to the user's sketch
2026-08-15): a round-trip flow diagram closing the intro (`FreshEyesFlow.astro`): one tall
full-height Authoring session `.stage` box (orange) on the left with its run text at the top
and its judging text pinned to the bottom (`mt-auto` div, since `.stage > span` would
override the margin), a smaller vertically centered Reviewing session box (pink) on the
right, joined by two diagonal SVG arrows (muted currentColor stroke, marker arrowheads) —
out of the tall box's upper edge, back into its lower edge — each with a muted label rotated
along it; the desktop layout is a fixed-aspect relative container with absolutely positioned
boxes so the percentage-anchored arrows stay attached at any width — 900/175 when its column is
at least 60rem wide (a container query since 2026-12-29; keeps the gap between the tall box's two
texts at roughly 3-4 line breaks, per user 2026-08-15) and a taller 900/210 in a narrower column,
where the wrapped texts need the room (the SVG viewBox stays
900x175 and stretches, which shifts the arrow angles a couple of degrees there); below md
it swaps for three stacked boxes (the judging text as its own Authoring session box) with
centered `↓ label` lines between them (unlike the RPAC strip, which hides its arrows when it stacks). The `/fresh-eyes-review` command in the Authoring session box links the skill page. The "More than a code reviewer" part moved to the fresh-eyes-review skill page (2026-12-21), as a part of its text with an h2 of its own (2026-12-29).

/talking-to-humans deviations (2026-10-10, rows 2026-12-21): no lead demo and no single skill list. Two subsections (hairline, sans-serif h2, muted intro), each closing on the row of its skill: "Texts that go out under your name" (use-conversational-language), then "Explanations that are easy to follow" (explain-in-simple-language), whose two-paragraph intro closes on the inline new-tab "Get the use-my-mothertongue rule →" more-link. Then a section with the sans-serif h2 "Rules that apply both skills automatically" and a muted paragraph ending on a more-link to `/rules/`, followed by the three rule blocks (mono h3). No page-level closing link: the voice article link sits on the use-conversational-language skill page.

/productivity (2026-12-21): the plain shape, with no lead demo, no rules and no article link.

## Skill pages (2026-12-21)

`/skills/<name>/`, one per toolkit skill (`src/pages/skills/[name].astro`), in the standard
shell with the back-arrow wordmark. In order, a part left out when it has nothing to show:

1. Header, centered: the category's kicker in its hue, linking the category page (none for a
   skill in no category); the skill name as the only h1, mono, `text-2xl` on phones up to
   `text-4xl` from `md`, breaking anywhere so the longest name fits a phone; the muted catalogue
   line, with its chip before and its inline-code command after when it has them.
2. Text: the skill's hand-written component in a `.skill-text` wrapper. A muted intro, then h2
   parts (2026-12-29; names and order in `AGENTS.md`): muted paragraphs, `.bullets` with a bold
   lead and a muted detail, `.steps` (numbered) for what happens in sequence. On five pages a
   diagram opens `How it works` (Diagrams, below).
3. Demo, when the skill has one: under the h2 `Example`, inside the text at its `<slot />`, so
   `Related skills` and `Credits` come after it.
4. Link row: mono `Read the SKILL.md →` (GitHub, new tab), then the skill's article or source
   links (new tab; an internal one same tab).
5. `Where it fits in the task workflow` (h2), for the 8 skills on the main path only: the flow strip
   with the box of every phase that lists the skill marked `aria-current="step"` and filled
   (`bg-panel2`): one box, or Refine and Plan on harden-artifact (2026-12-29). It sits below the
   text and demo, so a phone does not open on five stacked boxes.
6. `Needs` (h2): a row per skill it needs, direct or not (name linking its page, catalogue line).
7. `Used by` (h2): the skills, then the rules that need it directly, as rows. A rule links its
   block on its category page, or its file on GitHub when no category lists it.
8. `Install the whole toolkit (recommended)` (h2): the hero's install box look without its comment
   line (the command in green inside `<code>`, scrolling sideways when long, the copy button
   `CopyButton.astro` beside it), left-aligned, full content column width, holding the hero's
   command (`INSTALL_COMMAND` in `src/data/site.ts`), then an `Other ways to install →` more-link to
   `/getting-started/#other-ways` (2026-12-29). Then `Install only this skill` (h2), its own
   section, the same box with the skill's `npx skills add` command.
9. `More in <category kicker>` (h2): the category's other skills as chips (`bg-panel2`, bordered,
   mono 12px) linking their pages.
10. `Next step:` and a link to the next skill of the workflow, as a slim closing block.

No "Keep going" footer. The h2s are `text-xl`, one size below the category pages'. On its own page
a skill's name is never a link: `SkillLink.astro` renders it as plain mono bold there, in the
text, the catalogue line and the flow strip alike. With JS off everything shows but demo playback
and the copy button's action.

Diagrams (2026-12-21): inside the skill's text component, HTML and CSS (`FlowStrip.astro` for a
straight flow), an inline SVG only as `aria-hidden` decoration, never a script, an image file or
an embed. Five pages have one, where the point is who hands what to whom:

- fresh-eyes-review: `FreshEyesFlow.astro`, as on its category page. The round trip between the
  authoring and the reviewing session is the skill itself.
- self-review: your session, the reviewer, your session again, `SELF-REVIEW.md`. The reviewer
  gets the branch and a goal summary, not the plan, and the report ends in the PR.
- harden-artifact: the document, the fresh reviewer, the fresh session, you, the next phase. Three
  parties act in turn: the reviewer finds, the session tries to disprove, you decide.
- ensure-self-contained-doc: your session, the fresh reader, its report, your session again. The
  reader does not read the document's sources unless the document links to them, and only the
  session that wrote it can fill the gaps.
- execute-plan-tasks: `PLAN.md`, a fresh session, you, the next fresh session. One task per
  session, with your review and commit between two tasks.

The last four use `FlowStrip.astro`: `steps` (`title`, `hue`, `text`) render as `.stage` boxes,
the title bold in the box's border hue, the text through `LinkedLine`; a row with `→` between the
boxes in a column of at least 56rem, stacked with `↓` between them in a narrower one.

## 404 page, FAQ page, sitemap and preview pictures (2026-12-21)

`404.html`: standard shell, PageHeader (h1 + h2 + one muted line), two more-links, to the homepage
and, as `Every skill →`, to `/skills/`; `noindex`. `sitemap.xml` lists the content pages and every
page links it from `<head>`.

`/faq/`: back-arrow shell, PageHeader with the h1 `FAQ` and no h2 of its own, then one block per
question: the question as a `text-xl` h2, the muted answer (commands as inline code), and its
mono more-link when it has one. Reached from the footer and the docs sidebar.

Skill card (`assets/skill-card.svg`, rendered to `public/og/<name>.png`): 1200x630 on `#0D1117`,
the social card's mono font, two centered bold texts and nothing else: a small green tracked
`RPAC` kicker (the 8 workflow skills only) over `/<name>` in `#E6EDF3`, at most 90px, smaller for
a long name so it keeps an 80px margin each side.

## About page (2026-08-03)

`/about`, a nav page link (after `Docs`, before GitHub, on every page).
Standard shell: back-arrow wordmark, PageHeader (h1 + h2 + muted intro), then a 3-col grid
(stacks on mobile) of channel cards in the group-card look — Medium green, Discord purple,
LinkedIn blue, each an external link closing on a mono blue action line — then a
hairline-separated Free software block (orange kicker) ending on the repo link. No demos, no
Keep-going footer. Copy in COPY §15.

## Catalogue page (2026-10-10, skills only 2026-12-29)

`/skills/`, a category-page variant: back-arrow shell, PageHeader (h1 `All skills` + h2 + muted intro), no KeepGoing, no demo. One `py-10` hairline section per group (hue kicker, h2 linking the group page, bullet rows, `Open /<slug> →`), a "Miscellaneous" section only when a skill sits in no category, then a slim closing section (`py-8`) of one muted line that links `/rules/` and carries `id="rules"`, so an old link to the rules list still lands on its way there. Skills only since 2026-12-29: the rules list moved to `/rules/`. Row: blue mono name link to the skill's page, muted line with its skill names linked, then `Read the SKILL.md →`. A row may also carry an optional `.chip` beside the name (mono, 12px, bold like the Hero chips, no hue) and an optional inline-code command at the end of its line (the `Rules.astro` code style, `whitespace-nowrap`); both render only when set in `src/data/catalogue.ts`. The run-nx-checks row uses both (chip `Nx workspaces only`, command `./install.sh --exclude run-nx-checks`).

## Docs pages (2026-12-29)

`/getting-started/`, `/core-principles/` and `/rules/`: back-arrow shell with the sidebar, a
PageHeader (h1 + h2 + intro), then hairline sections with a sans h2 (`DocSection.astro`). No demo,
no "Keep going". Titles and meta descriptions in `src/data/docs.ts` (`DOCS`), copy in COPY §19 to
§21.

- `/getting-started/`, seven sections: "What is agent-toolkit?" (the FAQ answer read from
  `src/data/faq.ts`, then a skill and a rule as two bullets, bold lead plus muted detail); the
  install box of the skill pages; "Check that it works"; "Stay up to date" (the update hook, its
  two switches as code chips, how to update by hand, a more-link to the toolkit's
  `docs/auto-update.md`); "Add the opt-in rules" (a more-link to `/rules/`); "Other ways to install"
  (`id="other-ways"`: a muted intro line, then the hero's three links, from `INSTALL_DOCS` in
  `src/data/site.ts`: two bullets, each with a muted line, and the README in a muted line below
  them); "Where to go next" (three more-links, each with a muted line).
- `/core-principles/`: one section per idea of `src/data/principles.ts`, which also feeds the
  homepage grid. Each holds its paragraphs with skill names linked, a muted `Skills that apply this
  idea` label over its skills as chips (the look of the skill pages' "More in" chips) and, for the
  three ideas the homepage ties to an article, a new-tab `Read "<article title>" →` more-link. Then
  "A toolkit, not a framework" (`id="a-toolkit-not-a-framework"`): the homepage's intro and
  comparison panels (`FrameworkComparison.astro`, shared with the homepage) and a muted paragraph on
  the trade-off.
- `/rules/`: three muted intro paragraphs (why rules are opt-in; the install script as a code
  chip, with a new-tab more-link to the toolkit's `docs/install-rules.md`; which agents load
  rules), then one hairline section of `CatalogueRow.astro` rows: every toolkit rule in toolkit
  order, the mothertongue snippet last. A rule links its block on its category page and gets
  `Read the rule →`, or links its file on GitHub when no category lists it. Possible later
  addition: a demo of a rule steering behavior (git-read-only-by-default declining an unrequested
  push and asking for confirmation).

## Demo lineup (v1, one spec file each)

The hero demo lives on the homepage, demo 10 (no skill) on /task-workflow, every other one on
the page of the skill it shows (`SKILL_PAGES` in `src/data/skill-pages.ts`); the demos of the
five leading skills (2, 3, 4, 5, 6) also play on their category page. Scripts are written out in
`website.COPY.md`.

1. use-conversational-language two-exchange "draft an answer" — hero.
2. refine-ticket grilling (one question, recommendation, then the save and the next-step
   hand-off) — /skills/refine-ticket and /task-workflow.
3. fetch-pr-review → /clear → refine-pr-review triage (the comment quoted by its opening words,
   a muted reasoning line, address / partial (recommended) / push back, the typed 2, then the
   batch confirmation, extended 2026-10-09; extended 2026-08-06 through the verdict pick to the
   ANSWERS and REQUIREMENTS saves and the /create-implementation-plan hand-off) —
   /skills/refine-pr-review and /pr-review-assistants.
4. fresh-eyes-review invoked with an explicit target (the 4521-archive branch, per user
   2026-08-15 so the demo shows the input mode the copy leads with), prompt approval, then 3
   findings judged against the task, one dismissed as intentional (extended 2026-08-14 from
   the single findings line) — /skills/fresh-eyes-review and /fresh-eyes-review.
5. context-checkup audit with a proposed trim, accepted, ending on the savings line —
   /skills/context-checkup and /context-hygiene.
6. self-improve turning a correction into a doc diff, ending on the "Not applied yet" word-delta
   line with no options menu (2026-10-09) — /skills/self-improve and /skills-docs-authoring.
7. use-conversational-language two-exchange "write a message on why we needed this refactor" — /skills/use-conversational-language.
8. fetch-ticket saving a ticket into a self-contained file, then the next-step hand-off —
   /skills/fetch-ticket.
9. create-implementation-plan asking where the serializer should live, then the save and the
   next-step hand-off, execute or split (2026-10-13) — /skills/create-implementation-plan.
10. plain-prompt plan execution running the checks (no skill invoked) — /task-workflow, in the
    "Execute the plan" block.
11. handover saving a PR description ready to paste — /skills/handover.
12. create-manual-test-instructions saving a manual test file — /skills/create-manual-test-instructions.
13. review-ticket delivering its triage verdict, closing on the muted `/verify-understanding`
    hand-off — /skills/review-ticket.
14. compact-docs-writer minimal rewrite diff with a measured word delta (spec `14-compact-doc`) —
    /skills/compact-docs-writer.
15. compact-skill-creator trigger-type intake, then the drafted skill (spec `15-create-skill`) —
    /skills/compact-skill-creator.
16. memory-doctor relocating one block into its doc, four options ending in "Something else"
    (spec `16-memory-doctor`) — /skills/memory-doctor.
17. review-code-assistant surfacing one grounded finding as three outputs: the heading line, the
    expected-vs-actual explanation and the green suggested comment, ready to paste (spec
    `17-review-code-assistant`, added 2026-08-06) — /skills/review-code-assistant.
18. check-ticket-implementation reporting the tally, the requirements needing attention and the
    saved report, all it prints (spec `18-check-ticket`, added 2026-08-07) —
    /skills/check-ticket-implementation. Only demo carrying status emoji.
19. agentify-project audit, the multi-select menu rendered single-select with All
    recommended, each of the three steps proposed and approved, the run confirmed, then the
    memory-doctor and context-checkup hand-off (spec `19-agentify-project`, added 2026-10-09) —
    /skills/agentify-project.
20. maintainer-review verdict, one blocking finding, one comment it checked, answered but still
    applying, then the recommended next action (spec `20-maintainer-review`, added 2026-10-09) —
    /skills/maintainer-review.
21. verify-understanding teach-back: the developer explains the 1234-users export, is
    corrected from the review, and gets the open question to raise with the PO, then the
    refine-ticket hand-off (spec `21-verify-understanding`, added 2026-10-09) —
    /skills/verify-understanding.
22. split-plan-tasks settling one task boundary, then appending the task list and the
    execute-plan-tasks hand-off (spec `22-split-plan-tasks`, added 2026-10-13) —
    /skills/split-plan-tasks.
23. execute-plan-tasks picking the first task, implementing and verifying it, ticking it off,
    then the commit subject and the next-task hand-off (spec `23-execute-plan-tasks`, added
    2026-10-13) — /skills/execute-plan-tasks.
24. harden-artifact on the 1234-users plan: one proven finding fixed, a clean second round, then
    the two prompts for the next phase, to run in a fresh session (spec `24-harden-artifact`,
    added 2026-10-10, hand-off 2026-12-21) — /skills/harden-artifact.
25. self-review with no argument on the 1234-users branch: the goal it judges against, two
    findings walked one at a time, a leftover fixed and a redundancy dismissed with a reason, a
    round 2 on the fix, the saved report and the commit, stamp, checks and paste reminders (spec
    `25-self-review`, added 2026-10-10) — /skills/self-review.
26. explain-in-simple-language before/after: the same question "Why do we pass the index here?" answered with a stand-in (pink), then reworded through the skill (green), the SKILL.md's own example pair (spec `26-explain-simple`, added 2026-10-10) — /skills/explain-in-simple-language.
27. attach-to-ticket on a pasted image: the caption it read off the image recommended, the save
    as `attachment-3.png`, the /refine-ticket hand-off (added 2026-12-21) — /skills/attach-to-ticket.
28. fetch-pr-review confirming the planning folder it guessed from the linked ticket, the saved
    path, the /refine-pr-review hand-off (added 2026-12-21) — /skills/fetch-pr-review.
29. extract-pr-review-rules: fetch and one sub-agent per reviewer, the rule batch (topic,
    verdict, author; the covered one muted as struck), the user striking one, the self-improve
    diffs approved, the checkpoint path and counts (added 2026-12-21) —
    /skills/extract-pr-review-rules.
30. ensure-self-contained-doc on the 1234-users plan: the starting instruction and excluded
    files, the reader's report, one answer added, one question to the user, a round 2 that
    changes nothing, the summary; no next command (added 2026-12-21) —
    /skills/ensure-self-contained-doc.
31. grill-me on a nightly CSV export by email: two recommended questions answered, a muted fact
    it looked up instead of asking, the confirmation and the settled decisions (added
    2026-12-21) — /skills/grill-me.
32. prepare-prompt for a session that checks the export fix: the prompt as one fenced block of
    four lines pointing at the branch and the requirements (added 2026-12-21) —
    /skills/prepare-prompt.
33. generate-lessons on Postgres query plans: the mission and prior-knowledge questions, the
    MISSION.md and RESOURCES.md save, the first lesson, the report (open command, minutes of the
    overview page and the lesson summary) (added 2026-12-21) — /skills/generate-lessons.
34. run-nx-checks with no argument: the base, each target clean, one test failure left with its
    reason, the changed files (added 2026-12-21) — /skills/run-nx-checks.

The flow demos (2, 3, 8, 9, 22, 23, 27, 28) close with the skill's real hand-off suggestion,
rendered muted: `Next: /clear, then <command for the next phase or task>`. Demos 13, 19, 20 and 21
also close on a muted `Next:` line naming the next step, without the `/clear`. Demo 24 closes
instead on the two prompts harden-artifact prints, muted, with no `Next:` and no `/clear`. Every
toolkit skill has a demo (thirty-four specs); the workflow band has a static figure instead.

`/rules/` shipped without a demo; a git-read-only-by-default demo stays a possible later addition
to it (see "Docs pages").

## Copy status

Copy lives in `website.COPY.md`, which mirrors the shipped code (the code is the truth, see
AGENTS.md) and wins over any text shown in this doc or the mockups. New copy stays short, human,
non-salesy, per the DECISIONS copy rules (no dashes as punctuation, straight apostrophes).

## Accessibility & performance

Per DECISIONS acceptance criteria: renders with JS disabled except playback, visible focus
(2px green outline like the reference), reduced motion respected, responsive to mobile,
Lighthouse performance and accessibility 95+, OpenGraph/social meta on every page. Every demo
has its text version, so no page needs JS to show its content.

## Open items

- Lucide icon picks per section and per skill page.
