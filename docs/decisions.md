# Decisions

Why the site is the way it is, where the code can't show it. Add an entry with its reason; when a
decision changes, replace its entry.

## Purpose

- Developers were won over by a live talk with short demos, not by the README or the articles. The
  site copies that: short texts and animated terminal demos, never long prose.
- Rejected for the look: split panes, numbered section labels, multi-column install grids, a dense
  page ("too chaotic, we need simple, quick, effective").
- Out of scope: a blog (Medium stays the home for articles), search, an "on this page" list.

## Repo and tech

- Its own repo, so the toolkit stays markdown and shell with no dependencies. Nothing of the site
  lands there but links to it. Not named `eai-org.github.io`, to leave the organization's root URL
  free.
- The nightly deploy re-enables itself, because GitHub turns off scheduled workflows after about
  60 quiet days.
- Demos are generated from specs, never recorded, so a change is a text edit.
- The sitemap is a small endpoint instead of `@astrojs/sitemap`: it lists exactly the content
  pages and adds no dependency.
- Redirects are Astro stub pages: GitHub Pages has no server-side redirects.

## Pages

- The toolkit README groups skills by what they are, the site by the situation the visitor is in.
- A skill's URL holds no category, so it survives a move to another category. Rules get no page.
- Old `/<category>/#<skill>` links still land: the skill's row on its category page carries the
  `id`. `/skills/` keeps `id="rules"` for the same reason.
- review-ticket and check-ticket-implementation sit in Task workflow, not PR reviews: they are
  closer to a developer's own task.
- run-nx-checks is in no category, tagged "Nx workspaces only": it is the one stack-specific
  skill, and the site says the toolkit fits any project.
- Leading skills, whose demo also plays on the category page: refine-ticket (shows the idea of
  RPAC), refine-pr-review (its demo covers the whole incoming review), fresh-eyes-review (names
  the category), context-checkup (points to the other two), self-improve (the other skills hand it
  their lessons). Talking to humans and Productivity have none: their skills weigh the same.
- No skills chain on the homepage: tried, and too chaotic there. It lives on `/task-workflow/`.
- `/core-principles/` is not a render of the toolkit's `docs/core-philosophy.md`, which is written
  for agents. It keeps the homepage's six idea names.
- On a skill page the workflow strip (`RpaFlow.astro`) sits below the text and demo, so a phone
  doesn't open on five stacked boxes.
- The footer lists no agents: a list at the bottom of every page looked ugly.

## Navigation

- The nav's docs link is `Docs`, not `Skills`: it tells a first-time visitor that documentation
  exists and starts them at the beginning.
- The sidebar uses the short category names, because a newcomer doesn't know "RPAC". It lists no
  rule (no page to open), no About us (about the community, and in the nav) and no homepage
  section (the sidebar would vanish on click).
- Under Task workflow a skill shows in every phase that uses it, because that group is a map of
  the workflow. Only there may a skill repeat.
- One group is open at a time. Opening every group that lists self-review unfolded Task workflow
  for a visitor who clicked it in Fresh eyes review.
- On small screens the sidebar is a folding bar, not a menu button: the nav has no room for one,
  and the bar needs no JavaScript. Each page renders the tree twice, since CSS can't force a
  `<details>` open in every browser.
- "Keep going", "More in", "Next step" and the back arrow stay beside the sidebar: on a phone they
  are the links in reach at the end of a page.
- No "previous" and "next" links: sidebar order would contradict "Next step".
