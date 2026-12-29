# Copy

Where each text lives: [structure.md](structure.md).

## Voice

- Plain, friendly, short, for a first-time visitor. Pages read like good documentation.
- No dashes as punctuation, straight apostrophes. The em dashes in the use-conversational-language
  text and in the pink demo replies are deliberate.
- No AI tells: "not X but Y" when nobody said X, a slogan or closing line that only rounds off, a
  rhetorical question.
- Name what the reader would type or see (`/create-implementation-plan`, `PR-REVIEW.md`), never an
  abstract stand-in ("the task workflow"), and show the same command in that skill's demo.
- Every text makes sense on its own page, with no "the skill above" or "on this page".
- Use a source article to understand the topic; don't lift sentences that read odd out of context.
  The articles are linked from the toolkit's `docs/core-philosophy.md`.
- When rewording, keep a change only where it beats the old text.

## Francesco's wording

Francesco owns this repo. Ask him before rewording the fresh-eyes-review copy:
`src/pages/fresh-eyes-review.astro`, `src/components/FreshEyesFlow.astro` and
`src/components/skills/fresh-eyes-review.astro`. The two contexts there are the "authoring
session" (or "your main session") and the "reviewing session".

## Agent names

The agents the toolkit works with (Claude Code, Codex, ...) are listed, always as examples, only
in the homepage meta description (`src/data/site.ts`) and the FAQ answer about agents. Page titles
and category, skill and docs page descriptions name none. Naming one as a product, like the Claude
Code plugin, is fine elsewhere. Before editing either list, reread the "Agent-agnostic" line of
the toolkit's `docs/core-philosophy.md`: no test compares them.

## Skill texts

`src/components/skills/<name>.astro`:

- Stop at what the reader needs to pick the skill; the mechanics stay behind the `Read the
  SKILL.md` link.
- The first sentence adds to the catalogue line shown above it, never repeats it: a test compares
  their first five words.
- One `<slot />`, where the page puts the demo under an `Example` h2.
- h2s only where needed, in this order: `When to use it`, `How it works`, `What you get`, `Good to
  know`, the slot, `Related skills`, `Credits`. Another one only for content none of them fits,
  like `What it comments on` on the review-code-assistant page.

## Skill names are links

A skill name in a text links `/skills/<name>/`: `<SkillLink>` in markup, `<LinkedLine>` for a
plain string such as a catalogue line. Never link `/<category>/#<skill>`. Not linked: the name on
its own page, titles and headings, demos, text meant to be copied (`<code>`), `<meta>` content, a
category's slug inside a link to that category.
