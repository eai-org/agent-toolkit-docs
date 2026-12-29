# Demos

Every demo is generated from `demos/specs/<nn>-<name>.yaml`; never edit or commit a `.cast`. The
events a spec can hold are the `DemoEvent` type in `scripts/lib/cast.ts`.

To add one: write the spec under the next free number, then name it in the skill's `demo` in
`src/data/skill-pages.ts`, with the spec's `cols` and `rows` and a `label`, the demo's accessible
name. A category page replays the demo of its leading skill through `LeadDemo`.

- Realistic, but only what the skill really does: read its `SKILL.md` first, and end on its real
  hand-off (a muted `Next: ...`) only if it prints one.
- It shows a generic agent app, never a shell: no `$` prompt, no agent's branding.
- Graspable in seconds. A long dialogue is cut to the exchange that shows the skill's point.
- Colours: pink for a stiff AI reply, green for the human version, muted for hand-offs and asides.
  `diff: true` only where the skill shows a diff.
- Most specs share one story, the `1234-users` ticket (a user export that leaves out deleted
  users). Reuse it, with file names and facts that match the other specs.
- A feature a spec can't show truthfully, like the workflow band's buttons, gets a static HTML
  figure in the page.
