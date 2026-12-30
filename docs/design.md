# Design

Tokens and shared classes: `src/styles/global.css`. Reuse them and the components in
`src/components/` before adding new ones.

## Principles

- Minimal and calm: one centered column, one idea at a time, short texts, hairline dividers. The
  terminal demos are the one thing that stands out.
- Mono for display, kickers, terminals and links that read as commands; sans for body text. System
  fonts only.
- Green is the accent (buttons, focus, the current page). Each category has a hue, in
  `src/data/groups.ts`; two groups in a row never share one.
- Icons: Lucide, inlined as SVG. No icon font.
- Only the demos move, plus the hero's blinking cursor and quiet hover states. No scroll effects.
  `prefers-reduced-motion` stops them all.
- Section separators span the content column, never the full viewport.

## Constraints

- Everything but demo playback, the copy button and the theme button works without JavaScript.
  Every demo has its text version.
- Works at 360px, where the nav is full: nothing more fits in it.
- Visible focus, Lighthouse performance and accessibility 95 or more, the install command within
  one screen of the hero.
- Each colour token is a `light-dark()` pair. Terminals stay dark in both themes, because the
  casts bake in the dark palette.
- Beside the sidebar the page column is narrower than the window suggests, so a wide figure picks
  its layout with a container query, not a breakpoint.

## Diagrams

Inside the skill's text, at the top of its section (usually `How it works`), only where the
point is who hands what to whom. HTML and CSS: `FlowStrip.astro` for a straight flow,
`FreshEyesFlow.astro` for the fresh-eyes round trip. An inline SVG only as `aria-hidden`
decoration; never a script, an image file or an embed.
