import { create } from 'zustand';

export type Phase = 'call' | 'live' | 'draft' | 'sent';

type Line = { who: 'Dana' | 'Jacob'; text: string };

type GraphState = {
  phase: Phase;
  lines: Line[];
  seats: number | null;
  stageName: string | null;
  tasks: { title: string; meta: string }[];
  mail: { subject: string; body: string } | null;
  sent: boolean;
  notes: { author: string; text: string }[];
  join: () => void;
  compose: () => void;
  send: () => void;
};

const heard: Line[] = [
  { who: 'Dana', text: 'Let’s roll it out to all six of us.' },
  { who: 'Jacob', text: 'Great, I’ll send pricing today.' },
  { who: 'Dana', text: 'Can onboarding start Thursday?' },
];

export const headlines: Record<Phase, string> = {
  call: 'It starts\nwith a call.',
  live: 'Everything\nupdates itself.',
  draft: 'You stay\nin control.',
  sent: 'Sent. Everything\nstays in sync.',
};

export function atPhase(phase: Phase, min: Phase) {
  const rank: Record<Phase, number> = { call: 0, live: 1, draft: 2, sent: 3 };
  return rank[phase] >= rank[min];
}

export const useGraph = create<GraphState>((set) => ({
  phase: 'call',
  lines: heard.slice(0, 1),
  seats: null,
  stageName: null,
  tasks: [],
  mail: null,
  sent: false,
  notes: [],
  join: () =>
    set({
      phase: 'live',
      lines: heard,
      seats: 6,
      stageName: 'Rollout',
      tasks: [
        { title: 'Send pricing to Dana', meta: 'Jacob · Today · From the call' },
        { title: 'Onboarding · Northwind', meta: 'Thu · 10:00–11:00 · Dana’s team · 6' },
      ],
    }),
  compose: () =>
    set((state) => ({
      phase: 'draft',
      lines: state.lines.length > 1 ? state.lines : heard,
      seats: state.seats ?? 6,
      stageName: state.stageName ?? 'Rollout',
      tasks:
        state.tasks.length > 0
          ? state.tasks
          : [
              { title: 'Send pricing to Dana', meta: 'Jacob · Today · From the call' },
              { title: 'Onboarding · Northwind', meta: 'Thu · 10:00–11:00 · Dana’s team · 6' },
            ],
      mail: {
        subject: 'Pricing for your team of six',
        body: 'Hi Dana, great talking today. Here’s pricing for your team of six, and you’re all set for Thursday’s onboarding at 10.',
      },
    })),
  send: () =>
    set((state) => ({
      phase: 'sent',
      sent: true,
      mail: state.mail ?? {
        subject: 'Pricing for your team of six',
        body: 'Hi Dana, great talking today. Here’s pricing for your team of six, and you’re all set for Thursday’s onboarding at 10.',
      },
      notes: [
        { author: 'Isomorph', text: 'Northwind is moving to 6 seats. The pricing draft is ready.' },
        { author: 'Julia', text: 'On it. Starting the rollout plan.' },
      ],
    })),
}));
