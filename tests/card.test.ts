import { describe, expect, test } from 'vitest';
import { cardFontSize, skillCardSvg } from '../scripts/lib/card';

const TEMPLATE = '<text>__KICKER__</text><text font-size="__SIZE__">__NAME__</text>';

describe('skill card', () => {
  test('the longest name fits in 1040px at 0.62 em per character', () => {
    const text = '/create-manual-test-instructions';
    expect(cardFontSize(text) * 0.62 * text.length).toBeLessThanOrEqual(1040);
  });

  test('short names stop at 90px', () => {
    expect(cardFontSize('/x')).toBe(90);
  });

  test('shows the name with a slash, and RPAC only when asked', () => {
    const plain = skillCardSvg(TEMPLATE, 'grill-me', false);
    expect(plain).toContain('>/grill-me<');
    expect(plain).toContain(`font-size="${cardFontSize('/grill-me')}"`);
    expect(plain).not.toContain('RPAC');
    expect(skillCardSvg(TEMPLATE, 'fetch-ticket', true)).toContain('>RPAC<');
  });
});
