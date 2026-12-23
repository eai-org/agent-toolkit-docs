import type { Requires } from './toolkit';

/** everything `name` needs: its direct needs first, in the file's order, then theirs */
export function needsOf(name: string, skills: Record<string, string[]>, known: Set<string>): string[] {
  const seen = new Set([name]);
  const out: string[] = [];
  const queue = [name];
  while (queue.length) {
    for (const need of skills[queue.shift()!] ?? []) {
      if (seen.has(need)) continue;
      seen.add(need);
      if (!known.has(need)) continue;
      out.push(need);
      queue.push(need);
    }
  }
  return out;
}

/** the skills and rules that need `name` directly, each sorted by name */
export function usedBy(name: string, r: Requires): { skills: string[]; rules: string[] } {
  const users = (map: Record<string, string[]>) =>
    Object.keys(map).filter((user) => user !== name && map[user].includes(name)).sort();
  return { skills: users(r.skills), rules: users(r.rules) };
}
