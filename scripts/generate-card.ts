import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import { phaseOf } from '../src/data/workflow';
import { readToolkit } from '../src/lib/toolkit';
import { skillCardSvg } from './lib/card';

const render = (svg: string) =>
  new Resvg(svg, { fitTo: { mode: 'width', value: 1200 }, font: { loadSystemFonts: true } }).render().asPng();

writeFileSync('public/social-card.png', render(readFileSync('assets/social-card.svg', 'utf8')));
console.log('public/social-card.png generated');

const template = readFileSync('assets/skill-card.svg', 'utf8');
const { skills } = readToolkit();
rmSync('public/og', { recursive: true, force: true });
mkdirSync('public/og', { recursive: true });
for (const { name } of skills) {
  writeFileSync(`public/og/${name}.png`, render(skillCardSvg(template, name, phaseOf(name) !== undefined)));
}
console.log(`public/og/ generated: ${skills.length} skill cards`);
