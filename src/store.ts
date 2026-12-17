import { create } from 'zustand';

export const stages = ['call', 'context', 'draft', 'sent'] as const;
export type Stage = (typeof stages)[number];

const rank: Record<Stage, number> = {
  call: 0,
  context: 1,
  draft: 2,
  sent: 3,
};

type MacroState = {
  stage: Stage;
  setStage: (stage: Stage) => void;
};

export const useMacro = create<MacroState>((set) => ({
  stage: 'call',
  setStage: (stage) => set({ stage }),
}));

export function atLeast(stage: Stage, min: Stage) {
  return rank[stage] >= rank[min];
}

export const headlines: Record<Stage, string> = {
  call: 'It starts\nwith a call.',
  context: 'Your agents already\nhave the context.',
  draft: 'You stay\nin control.',
  sent: 'Sent. Everything\nstays in sync.',
};

export const transcript = [
  { who: 'Dana', text: 'Let’s roll it out to all six of us.' },
  { who: 'Jacob', text: 'Great, I’ll send pricing today.' },
  { who: 'Dana', text: 'Can onboarding start Thursday?' },
] as const;

export function visibleTranscript(stage: Stage) {
  return atLeast(stage, 'context') ? transcript : transcript.slice(0, 1);
}
