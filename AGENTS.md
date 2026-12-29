# agent-toolkit-docs

- The source code is the truth for user-visible copy; the planning docs mirror it. Whenever
  copy, demos, layout, or scope change, sync the matching doc in the same change, without
  asking: `planning/website.COPY.md` copy, `planning/website.DESIGN.md` layout/visuals,
  `planning/website.DECISIONS.md` scope and tech.
- Copy rules: no dashes as punctuation, straight apostrophes. The em dashes in the
  use-conversational-language text and the pink demo replies are deliberate. Write plain, friendly
  copy for a first-time visitor, free of AI tells ("not X but Y" when nobody said X, a slogan or
  closing line that only rounds off, a rhetorical question); use a source article to understand the
  topic, never just lift its sentences when they read odd out of context. Name what the reader would
  type or see (`/create-implementation-plan`, `PR-REVIEW.md`), never an abstract stand-in ("the task
  workflow"), and show the same command in that skill's demo. Skill texts stop at what the reader
  needs to pick the skill; the mechanics stay behind the `Read the SKILL.md` link. The agents it
  works with (Claude Code, Codex, ...) are listed only in the homepage meta description
  (`src/data/site.ts`) and the FAQ answer about agents; no page title and no category, skill or docs
  page (`DOCS`) description names one. The fresh-eyes-review copy in section 7 of
  `planning/website.COPY.md` (the `/fresh-eyes-review` page, `src/components/FreshEyesFlow.astro`,
  the skill's text) is Francesco's wording: ask him before rewording it.
- Never guess a skill's behavior in copy or demo specs: read its `SKILL.md` in
  `../agent-toolkit/skills/` and the articles linked from
  `../agent-toolkit/docs/core-philosophy.md`.
- Demos are generated: edit `demos/specs/*.yaml`, never a `.cast` file. `npm run build` compiles
  them (plus `llms.txt`, the social card and each skill's preview picture in `public/og/`) before
  `astro build`.
- No binaries or build output in git.
- A skill text's first sentence adds to its catalogue line, never repeats it: a test compares
  their first five words. A diagram goes inside the skill's text component
  (`src/components/skills/<name>.astro`) as HTML and CSS: `src/components/FlowStrip.astro` for a
  straight flow, while fresh-eyes-review reuses `src/components/FreshEyesFlow.astro`. An inline SVG
  is allowed only as `aria-hidden` decoration; never a script, an image file or an embed.
  `planning/website.DESIGN.md` lists the pages that have one, each with its reason.
- A skill text holds one `<slot />`, where the page puts the demo under an `Example` h2. Its own
  h2s, only where needed and in this order: `When to use it`, `How it works`, `What you get`,
  `Good to know`, the slot, `Related skills`, `Credits`; another one only for content none of them
  fits.
- Category membership lives in the `skills` and `rules` arrays of `src/data/groups.ts` (skill rows
  and rule blocks or bullets, page order). The card count and the tests' link and rule-count checks
  derive from them; the per-page rows of `tests/category.test.ts` (title, description, headings,
  `casts`, `links`) stay hand-edited.
- The docs sidebar renders the tree of `src/lib/sidebar.ts`: `DOCS` (`src/data/docs.ts`), `GROUPS`,
  the toolkit checkout and, for the task workflow, `WORKFLOW_SECTIONS` (`src/data/workflow.ts`),
  which also feeds the rows of `/task-workflow/`: a task workflow skill goes there and into
  `GROUPS`. A page has the sidebar exactly when the tree lists it; a toolkit skill in no group
  shows under "Miscellaneous".
- `/skills/` and one page per toolkit skill, `/skills/<name>/` (`src/pages/skills/[name].astro`),
  are generated from the toolkit checkout (read only through `src/lib/toolkit.ts`): names,
  "Needs", "Used by" and the install command come from it (`openpack.json` for the last three), so
  a new toolkit skill gets a page with no change here. Hand-written per skill: the catalogue line
  in `src/data/catalogue.ts` (plus a `meta` for the page's meta description when the line doesn't
  complete "<name> is an agent-toolkit skill that ..." within 160 characters), the page text in
  `src/components/skills/<name>.astro`, the demo and extra links in `src/data/skill-pages.ts`; the
  task workflow path (strip phases, "Next step") in `src/data/workflow.ts`.
- A skill name in a text links `/skills/<name>/`: `<SkillLink>` in markup, `<LinkedLine>` for a
  plain string such as a catalogue line. Not linked: the name on its own page, titles and
  headings, demos, text meant to be copied (`<code>`), `<meta>` content, a category's slug inside
  a link to that category. Never link `/<category>/#<skill>`.
- When the toolkit renames a skill, the change that renames it in the site's data also adds a
  redirect from `/skills/<old-name>` to `<base>/skills/<new-name>/` in `redirects` of
  `astro.config.mjs`, built on the base like `/conversational-language`.
- `npm test` runs the unit tests (cast compiler, card, demo text, `relations`, `link-names`, the
  count label and workflow sections of `groups`, the tree of `sidebar`, the phases of `skill-pages`,
  the fixed sentence and FAQ data of `page`) and, if `dist/` exists, the page content checks (the
  rest of `page`, `sidebar` and `skill-pages`, `category`, `docs-pages`). The toolkit is read at
  `TOOLKIT_DIR` (default `../agent-toolkit`); its checks skip only when `TOOLKIT_DIR` is unset and
  `../agent-toolkit` is absent: the FAQ skill-name check, the `openpack.json` check of `relations`,
  the rest of `groups` (its href check also needs `dist/`), and `tests/catalogue.test.ts` past its
  sanitizer, line-rule and skill description tests. `tests/llms.test.ts` runs only with
  `dist/llms.txt` and then needs the toolkit, and so do the page checks when `dist/` exists (the
  catalogue block reads it).
- Every PR gets a Cloudflare Pages preview (`.github/workflows/preview.yml`), built with
  `SITE_BASE=/` (previews serve at a domain root): keep paths on `import.meta.env.BASE_URL`,
  never hardcode the base. Needs repo secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`,
  and a direct-upload Pages project (the build reads the agent-toolkit checkout, so Cloudflare
  can't build it).
- Before launch: create the GoatCounter site, then uncomment the analytics script tag in
  `src/layouts/Base.astro` and replace `GOATCOUNTER_CODE` with the real code.
