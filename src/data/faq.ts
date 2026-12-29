import { AGENTS, REPO_URL } from './site';

export interface FaqEntry {
  q: string;
  /** two or three sentences, `backticks` mark text to copy */
  a: string;
  /** a full URL, or a path under the site base when `internal` */
  more?: { label: string; href: string; internal?: boolean };
}

export const FAQ: FaqEntry[] = [
  {
    q: 'What is agent-toolkit?',
    a: 'A collection of small skills and opt-in rules for AI coding agents, made by Engineering in the Age of AI. Each skill turns a repetitive daily task, like fetching a ticket, planning a change or reviewing a PR, into something you start with one command, while you keep making the decisions. You use only the parts you need, in any project and tech stack.',
  },
  {
    q: 'Which agents does it work with?',
    a: `It works with ${AGENTS.join(', ')} and others. The skills are plain Markdown files, so nothing ties them to one agent. The rules need an agent that loads a rules folder by itself, such as Claude Code.`,
  },
  {
    q: 'How do I install it?',
    a: 'Clone the repository and run `./install.sh` to install the skills. The rules are opt-in and install separately with `./install-opinionated-rules.sh`. You can also install the skills with `npx skills add eai-org/agent-toolkit` or from the Claude Code plugin marketplace.',
    more: { label: 'See the install options', href: '/getting-started/', internal: true },
  },
  {
    q: 'Is it free?',
    a: 'Yes, it is free and open source, released under the MIT license.',
    more: { label: 'Browse the source on GitHub', href: REPO_URL },
  },
];
