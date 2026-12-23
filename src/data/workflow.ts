export type Phase = 'ticket' | 'refine' | 'plan' | 'act' | 'consolidate';

/** the main path through the task workflow, in order */
export const RPAC: { phase: Phase; label: string; skills: string[] }[] = [
  { phase: 'ticket', label: 'Ticket', skills: ['fetch-ticket'] },
  { phase: 'refine', label: 'Refine', skills: ['refine-ticket'] },
  { phase: 'plan', label: 'Plan', skills: ['create-implementation-plan', 'harden-artifact'] },
  { phase: 'act', label: 'Act', skills: ['split-plan-tasks', 'execute-plan-tasks'] },
  { phase: 'consolidate', label: 'Consolidate', skills: ['self-review', 'handover'] },
];

export const NEXT_STEP: Record<string, string> = {
  'fetch-ticket': 'refine-ticket',
  'refine-ticket': 'create-implementation-plan',
  'create-implementation-plan': 'split-plan-tasks',
  'harden-artifact': 'split-plan-tasks',
  'split-plan-tasks': 'execute-plan-tasks',
  'execute-plan-tasks': 'self-review',
  'self-review': 'handover',
};

export const phaseOf = (skill: string): Phase | undefined =>
  RPAC.find((p) => p.skills.includes(skill))?.phase;
