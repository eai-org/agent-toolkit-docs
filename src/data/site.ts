// examples, not the full list: from the toolkit's docs/core-philosophy.md, reread it before editing
export const AGENTS = ['Claude Code', 'OpenCode', 'GitHub Copilot', 'Codex', 'Kimi'];

export const PUBLISHER = 'Engineering in the Age of AI';

export const REPO_URL = 'https://github.com/eai-org/agent-toolkit';

export const INSTALL_COMMAND = 'git clone https://github.com/eai-org/agent-toolkit.git && cd agent-toolkit && ./install.sh';

/** the other ways to install, as the hero and /getting-started/ link them */
export const INSTALL_DOCS = {
  agentwheel: `${REPO_URL}/blob/main/docs/install-with-agentwheel.md`,
  skillsSh: `${REPO_URL}/blob/main/docs/install-skills.md#install-via-skillssh`,
  plugin: `${REPO_URL}/blob/main/docs/install-skills.md#install-via-claude-code-plugin-marketplace`,
  readme: `${REPO_URL}#how-to-install-the-skills`,
};

export const agentList = `${AGENTS.slice(0, -1).join(', ')} and ${AGENTS.at(-1)}`;

/** the "what is it" sentence in every page's footer */
export const SITE_SENTENCE = `agent-toolkit is a free, open-source collection of skills and rules for AI coding agents such as ${agentList}, made by ${PUBLISHER}.`;

export const HOME_DESCRIPTION = `Minimalistic skills and rules for AI coding agents such as ${agentList}, to assist your daily work in any software engineering project`;
