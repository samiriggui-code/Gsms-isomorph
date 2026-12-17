import { create } from 'zustand';

export type Phase = 'call' | 'context' | 'draft' | 'sent';

type Line = { who: string; text: string };
type Task = { title: string; meta: string };
type Note = { author: string; text: string };

type GraphState = {
  phase: Phase;
  lines: Line[];
  seats: number | null;
  stage: string | null;
  tasks: Task[];
  mail: { subject: string; body: string } | null;
  sent: boolean;
  notes: Note[];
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
  context: 'Your agents already\nhave the context.',
  draft: 'You stay\nin control.',
  sent: 'Sent. Everything\nstays in sync.',
};

/** One workspace state. Every card is a view of it. */
export const useGraph = create<GraphState>((set) => ({
  phase: 'call',
  lines: heard.slice(0, 1),
  seats: null,
  stage: null,
  tasks: [],
  mail: null,
  sent: false,
  notes: [],
  join: () =>
    set({
      phase: 'context',
      lines: heard,
      seats: 6,
      stage: 'Rollout',
      tasks: [
        { title: 'Envoyer le tarif à Dana', meta: 'Jacob · aujourd’hui · depuis l’appel' },
        { title: 'Onboarding · Northwind', meta: 'Jeu · 10:00–11:00 · 6 sièges' },
      ],
    }),
  compose: () =>
    set({
      phase: 'draft',
      mail: {
        subject: 'Pricing for your team of six',
        body: 'Hi Dana, pricing for six seats is ready. Onboarding stays Thursday at 10.',
      },
    }),
  send: () =>
    set({
      phase: 'sent',
      sent: true,
      notes: [
        { author: 'Isomorph', text: 'Northwind passe à 6 sièges. Le tarif est parti.' },
        { author: 'Julia', text: 'Je lance le rollout.' },
      ],
    }),
}));
