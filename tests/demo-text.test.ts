import { describe, expect, test } from 'vitest';
import { demoText } from '../src/lib/demo-text';

describe('demoText', () => {
  test('keeps inputs, outputs and options in order and drops spinners', () => {
    const items = demoText({
      cols: 72,
      rows: 10,
      seed: 'x',
      events: [
        { input: 'TICKET.md', skill: '/refine-ticket' },
        { spinner: 'Reading…' },
        { output: 'Keep deleted users?' },
        { options: [{ text: 'no', recommended: true }, { text: 'yes' }] },
        { output: '+ added', diff: true },
        { output: 'Next: /clear', color: 'muted' },
      ],
    });
    expect(items).toEqual([
      { kind: 'input', text: 'TICKET.md', skill: '/refine-ticket' },
      { kind: 'output', text: 'Keep deleted users?', color: undefined, diff: undefined },
      { kind: 'options', options: [{ text: 'no', recommended: true }, { text: 'yes', recommended: false }] },
      { kind: 'output', text: '+ added', color: undefined, diff: true },
      { kind: 'output', text: 'Next: /clear', color: 'muted', diff: undefined },
    ]);
  });
});
