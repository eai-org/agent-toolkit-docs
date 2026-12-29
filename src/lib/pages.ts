import { DOCS } from '../data/docs';
import { GROUPS } from '../data/groups';

/** every content page as a path under the site base, in sitemap order */
export function contentPaths(skills: string[]): string[] {
  return [
    '',
    DOCS.gettingStarted.path,
    DOCS.corePrinciples.path,
    ...GROUPS.map((g) => `${g.slug}/`),
    'skills/',
    ...skills.map((name) => `skills/${name}/`),
    DOCS.rules.path,
    'about/',
    'faq/',
  ];
}
