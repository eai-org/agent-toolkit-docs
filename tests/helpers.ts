import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { AGENTS } from '../src/data/site';

export const read = (p: string) => readFileSync(p, 'utf8');

// The site base is '/agent-toolkit-docs' on Pages and '' on SITE_BASE=/ preview builds, and
// the preview workflow sets SITE_BASE on its build step only. So read the base back out of the
// build itself, off the favicon link that Base.astro emits on every page.
export const baseFrom = () => read('dist/index.html').match(/href="([^"]*)\/favicon\.svg"/)![1];

export const casts = (doc: string) => [...doc.matchAll(/\d{2}-[a-z-]+\.cast/g)].map((m) => m[0]);

/** the entity encoding Astro gives text */
export const escape = (x: string) =>
  x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;').replace(/"/g, '&quot;');

/** the entity encoding Astro gives an attribute value */
export const escapeAttr = (x: string) => x.replace(/&/g, '&#38;').replace(/"/g, '&#34;');

export const metaDescription = (html: string) => html.match(/<meta name="description" content="([^"]*)">/)?.[1];

// drop "GitHub " so a bare "Copilot" gets caught too
export const agentWords = AGENTS.map((a) => a.replace(/^GitHub /, ''));

export const escapeRegExp = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const htmlFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [],
  );

/** every built page that uses the layout, so no redirect stub */
export const layoutPages = () =>
  htmlFiles('dist').filter((p) => !read(p).startsWith('<!doctype html><title>Redirecting to:'));

/** from the h2 with this text to the end of its section */
export function sectionOf(html: string, heading: string): string | undefined {
  const at = html.indexOf(`>${heading}</h2>`);
  if (at < 0) return undefined;
  const end = html.indexOf('</section>', at);
  return html.slice(at, end < 0 ? undefined : end);
}

/** the flow strip box whose title links this phase's section of /task-workflow/, up to the next box */
export const stageBox = (html: string, phase: string) =>
  html.split('<div class="stage ').slice(1).find((box) => box.includes(`href="${baseFrom()}/task-workflow/#${phase}"`));
