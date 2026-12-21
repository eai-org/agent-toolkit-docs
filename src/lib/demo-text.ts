import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import type { DemoSpec } from '../../scripts/lib/cast';

export type DemoTextItem =
  | { kind: 'input'; text: string; skill?: string }
  | { kind: 'output'; text: string; color?: 'green' | 'pink' | 'muted'; diff?: boolean }
  | { kind: 'options'; options: { text: string; recommended: boolean }[] };

/** reads demos/specs/<cast>.yaml, relative to the repo root where the build runs */
export const readSpec = (cast: string): DemoSpec =>
  parse(readFileSync(`demos/specs/${cast}.yaml`, 'utf8')) as DemoSpec;

/** what a demo shows, in order. Spinners are left out, they only show progress */
export function demoText(spec: DemoSpec): DemoTextItem[] {
  return spec.events.flatMap((ev): DemoTextItem[] => {
    if ('input' in ev) return [{ kind: 'input', text: ev.input, skill: ev.skill }];
    if ('output' in ev) return [{ kind: 'output', text: ev.output, color: ev.color, diff: ev.diff }];
    if ('options' in ev) {
      return [{ kind: 'options', options: ev.options.map((o) => ({ text: o.text, recommended: !!o.recommended })) }];
    }
    return [];
  });
}
