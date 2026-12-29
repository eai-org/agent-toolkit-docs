import { CATALOGUE_TITLE } from '../data/catalogue';
import { DOCS } from '../data/docs';
import { GROUPS, MISCELLANEOUS, unplacedSkills } from '../data/groups';
import { WORKFLOW_SECTIONS } from '../data/workflow';

/** a path is under the site base, with no leading slash and a trailing one, like `contentPaths` */
export type SidebarEntry =
  | { kind: 'page'; label: string; path: string }
  | { kind: 'group'; label: string; path?: string; lists: { title?: string; skills: string[] }[] };

export interface SidebarSection {
  title: string;
  entries: SidebarEntry[];
}

const page = (label: string, path: string): SidebarEntry => ({ kind: 'page', label, path });

export const skillPath = (name: string) => `skills/${name}/`;

/** the docs tree, which lists only the given toolkit skills */
export function sidebarTree(toolkitSkills: string[]): SidebarSection[] {
  const known = new Set(toolkitSkills);
  const only = (skills: string[]) => skills.filter((name) => known.has(name));
  const groups: SidebarEntry[] = GROUPS.map((group) => ({
    kind: 'group',
    label: group.kicker,
    path: `${group.slug}/`,
    lists:
      group.slug === 'task-workflow'
        ? WORKFLOW_SECTIONS.map((section) => ({ title: section.label, skills: only(section.skills) }))
        : [{ skills: only(group.skills) }],
  }));
  const unplaced = unplacedSkills(toolkitSkills);
  if (unplaced.length) groups.push({ kind: 'group', label: MISCELLANEOUS, lists: [{ skills: unplaced }] });
  return [
    {
      title: 'Start here',
      entries: [
        page(DOCS.gettingStarted.title, DOCS.gettingStarted.path),
        page(DOCS.corePrinciples.title, DOCS.corePrinciples.path),
        page('FAQ', 'faq/'),
      ],
    },
    { title: 'Skills', entries: [page(CATALOGUE_TITLE, 'skills/'), ...groups] },
    { title: 'Rules', entries: [page(DOCS.rules.title, DOCS.rules.path)] },
  ];
}

/** every path the tree lists, once: a page has the sidebar exactly when its path is here */
export function sidebarPaths(tree: SidebarSection[]): string[] {
  const paths = tree.flatMap((section) =>
    section.entries.flatMap((entry) =>
      entry.kind === 'page'
        ? [entry.path]
        : [...(entry.path ? [entry.path] : []), ...entry.lists.flatMap((list) => list.skills.map(skillPath))],
    ),
  );
  return [...new Set(paths)];
}

/** where a page sits, for the closed small-screen bar; undefined for a path the tree does not list */
export function placeOf(tree: SidebarSection[], path: string): { parent: string; label: string } | undefined {
  for (const section of tree) {
    const entry = section.entries.find((e) => e.path === path);
    if (entry) return { parent: section.title, label: entry.label };
  }
  const skill = path.match(/^skills\/([^/]+)\/$/)?.[1];
  if (!skill || !sidebarPaths(tree).includes(path)) return undefined;
  // a skill the tree lists twice still has one home group, the one its own page names
  return { parent: GROUPS.find((group) => group.skills.includes(skill))?.kicker ?? MISCELLANEOUS, label: skill };
}
