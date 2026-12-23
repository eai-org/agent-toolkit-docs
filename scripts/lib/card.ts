// card fonts (Menlo, DejaVu Sans Mono) are 0.602 em wide, 1040px keeps an 80px margin each side
export const cardFontSize = (text: string) => Math.min(90, Math.floor(1040 / (text.length * 0.62)));

export function skillCardSvg(template: string, name: string, rpac: boolean): string {
  const text = `/${name}`;
  return template
    .replace('__KICKER__', rpac ? 'RPAC' : '')
    .replace('__SIZE__', String(cardFontSize(text)))
    .replace('__NAME__', text);
}
