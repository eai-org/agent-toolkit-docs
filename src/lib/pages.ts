import { GROUPS } from '../data/groups';

/** every content page as a path under the site base, in sitemap order */
export function contentPaths(skills: string[]): string[] {
  return [
    '',
    ...GROUPS.map((g) => `${g.slug}/`),
    'skills/',
    ...skills.map((name) => `skills/${name}/`),
    'about/',
    'faq/',
  ];
}
