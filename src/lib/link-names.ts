export type LinePart = string | { name: string; slash: boolean };

const escape = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** a name only counts as a whole word, so self-improve is not found inside self-improve-on-correction or fetch-ticket.md */
export function namePattern(names: string[]): RegExp | null {
  if (!names.length) return null;
  const longestFirst = [...names].sort((a, b) => b.length - a.length).map(escape);
  return new RegExp(`(?<![A-Za-z0-9/-])(/?)(${longestFirst.join('|')})(?![A-Za-z0-9/-]|\\.[A-Za-z0-9])`, 'g');
}

/** splits a plain string into text parts and skill name parts, keeping a leading slash */
export function linkSkillNames(text: string, names: string[]): LinePart[] {
  const pattern = namePattern(names);
  if (!pattern) return [text];
  const parts: LinePart[] = [];
  let at = 0;
  for (const m of text.matchAll(pattern)) {
    if (m.index > at) parts.push(text.slice(at, m.index));
    parts.push({ name: m[2], slash: m[1] === '/' });
    at = m.index + m[0].length;
  }
  if (at < text.length) parts.push(text.slice(at));
  return parts;
}
