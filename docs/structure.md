# Structure

## Where things live

- `src/data/`: `groups.ts` (the categories, "groups" in the site's copy), `catalogue.ts` (a line
  per skill and rule), `skill-pages.ts` (demo and extra links per skill), `workflow.ts` (phases,
  next steps), `docs.ts`, `principles.ts`, `faq.ts`, `site.ts`.
- `src/pages/`: page layouts and their text; the homepage blocks are in
  `src/components/sections/`.
- `src/components/skills/<name>.astro`: the text of a skill page, laid out by
  `src/pages/skills/[name].astro`.
- `src/lib/toolkit.ts`: every page reads the toolkit checkout through it.
- `scripts/`: what the build generates into `public/` (demo casts, `llms.txt`, preview pictures).

## A new toolkit skill

It gets its page, a catalogue row with a fallback line, "Needs", "Used by" and its install command
from the toolkit (`openpack.json` for the last three) with no change here, and sits under
"Miscellaneous" until placed. To place it:

1. `src/data/groups.ts`: its category's `skills`, in page order. A task workflow skill also goes
   in `WORKFLOW_SECTIONS` in `src/data/workflow.ts`, and in `RPAC` and `NEXT_STEP` there when it
   is on the main path (Ticket, Refine, Plan, Act, Consolidate).
2. `src/data/catalogue.ts`: its own line, plus a `meta` when the line doesn't complete "<name> is
   an agent-toolkit skill that ..." within 160 characters.
3. `src/components/skills/<name>.astro`: its text ([copy.md](copy.md)).
4. A demo ([demos.md](demos.md)).
5. `tests/category.test.ts`: the category's row, edited by hand.

A rule goes in its category's `rules` and gets a block or bullet on that page. No rule has a page.

## A renamed or removed one

A skill or rule name the site uses that the toolkit no longer has fails the tests, and with them
the nightly deploy. After a rename in the toolkit, replace the old name everywhere in `src/`,
`demos/specs/` and `tests/`. For a skill, also rename its text component and add a redirect from
`/skills/<old-name>` to `/skills/<new-name>/` in `astro.config.mjs`, its target built on the base
like the one there.

## Sidebar

`src/lib/sidebar.ts` builds the tree from the data above, and a page has the sidebar exactly when
the tree lists it. `WORKFLOW_SECTIONS` also feeds the rows of `/task-workflow/`. The sidebar holds
no `id`, `<section>`, `class="kicker"`, `<b class="sk">` or `aria-current="step"`: tests scan
whole pages for those.

## A new page

Besides its file in `src/pages/`: `contentPaths` in `src/lib/pages.ts` (sitemap and page tests),
and the tree in `src/lib/sidebar.ts` when it belongs in the docs. A docs page also gets an entry
in `src/data/docs.ts` and builds its sections with `DocSection`, like
`src/pages/getting-started.astro`.

## Tests

- A test derives what the toolkit can change on its own from the checkout, never hardcodes it. A
  changed toolkit description, or a skill or rule placed nowhere, only warns.
- With `dist/` present, the page checks need the toolkit.

## CI

- `deploy.yml` deploys on every push to `main` and every night, to pick up toolkit changes.
- `preview.yml` puts a Cloudflare Pages preview on every PR, built with `SITE_BASE=/`. It needs
  the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` and a direct-upload Pages
  project: Cloudflare can't build the site itself, because the build reads the toolkit checkout.
