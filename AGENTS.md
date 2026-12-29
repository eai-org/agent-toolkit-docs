# agent-toolkit-docs

The website of [agent-toolkit](https://github.com/eai-org/agent-toolkit): Astro, TypeScript and
Tailwind v4, static, on GitHub Pages. Its one job: a developer who uses AI coding agents gets the
toolkit's value within a minute, then installs it or stars the repo.

The code is the only source for copy, layout and demos: no doc mirrors it.

## Docs

Read the one your task touches, before you edit:

- [docs/copy.md](docs/copy.md): any text a visitor reads, page titles and meta descriptions
  included.
- [docs/demos.md](docs/demos.md): the terminal demos in `demos/specs/`.
- [docs/structure.md](docs/structure.md): adding, moving or renaming a skill, rule or page; the
  sidebar, links, tests, CI.
- [docs/design.md](docs/design.md): layout, styles, components, diagrams.
- [docs/decisions.md](docs/decisions.md): why the site is the way it is and what was rejected;
  read before changing its scope, navigation, page set or tech.

A choice whose reason the code can't show gets an entry in `docs/decisions.md`, in the same
change. Task plans go in `planning/` (gitignored).

## Commands

- `npm run build`: demo casts, `llms.txt` and preview pictures, then the site into `dist/`.
- `npm test`: the page checks read `dist/` and skip without it, so build first.
- `npm run dev`: run `npm run demos` once before it on a fresh checkout, or no demo plays.

Build and tests read the toolkit at `TOOLKIT_DIR`, default `../agent-toolkit`. In a git worktree
that default points nowhere: set `TOOLKIT_DIR` to the `agent-toolkit` folder next to the main
checkout, or the build fails and the tests skip their toolkit checks. With `dist/` present or a
wrong `TOOLKIT_DIR`, checks fail instead of skipping.

## Always

- Never guess what a skill does: read its `SKILL.md` in the toolkit's `skills/`.
- Never hardcode the site base: PR previews are served from `/`. Use `import.meta.env.BASE_URL`.
- No binaries or build output in git.
