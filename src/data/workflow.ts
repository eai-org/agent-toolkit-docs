export type Phase = 'ticket' | 'refine' | 'plan' | 'act' | 'consolidate';

/** the main path through the task workflow, in order */
export const RPAC: { phase: Phase; label: string; skills: string[] }[] = [
  { phase: 'ticket', label: 'Ticket', skills: ['fetch-ticket'] },
  { phase: 'refine', label: 'Refine', skills: ['refine-ticket', 'harden-artifact'] },
  { phase: 'plan', label: 'Plan', skills: ['create-implementation-plan', 'harden-artifact'] },
  { phase: 'act', label: 'Act', skills: ['split-plan-tasks', 'execute-plan-tasks'] },
  { phase: 'consolidate', label: 'Consolidate', skills: ['self-review', 'handover'] },
];

/** the sections of /task-workflow/ in page order, with the skills the sidebar lists under each */
export const WORKFLOW_SECTIONS: { id: Phase | 'extra'; label: string; skills: string[] }[] = [
  { id: 'ticket', label: 'Ticket', skills: ['fetch-ticket', 'attach-to-ticket'] },
  { id: 'refine', label: 'Refine', skills: ['refine-ticket', 'harden-artifact'] },
  { id: 'plan', label: 'Plan', skills: ['create-implementation-plan', 'harden-artifact'] },
  { id: 'act', label: 'Act', skills: ['split-plan-tasks', 'execute-plan-tasks'] },
  { id: 'consolidate', label: 'Consolidate', skills: ['self-review', 'handover'] },
  {
    id: 'extra',
    label: 'Any time',
    skills: [
      'create-manual-test-instructions',
      'review-ticket',
      'verify-understanding',
      'check-ticket-implementation',
      'ensure-self-contained-doc',
    ],
  },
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

/** every phase of the main path that lists the skill, in order */
export const phasesOf = (skill: string): Phase[] =>
  RPAC.filter((p) => p.skills.includes(skill)).map((p) => p.phase);
