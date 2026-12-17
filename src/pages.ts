import { catalog } from './catalog';

/** One Macro destination. The graph changes state with the menu, not with a new screen. */
export type PageId =
  | 'home'
  | 'mail'
  | 'chat'
  | 'tasks'
  | 'calendar'
  | 'docs'
  | 'crm'
  | 'calls';

export type Page = {
  id: PageId;
  label: string;
  blurb: string;
  ids: readonly string[];
};

const mail = ['pricing-mail', 'pricing-doc', 'dana-chat', 'claude', 'dana', 'deals'] as const;
const chat = ['deals', 'rollout-msg', 'dana-chat', 'dana', 'pricing-mail'] as const;
const tasks = ['send-pricing', 'northwind-project', 'demo-call', 'claude', 'dana'] as const;
const calendar = ['demo-northwind', 'thursday', 'demo-call'] as const;
const docs = ['pricing-doc', 'pricing-mail', 'northwind-project', 'pricing-pr'] as const;
const crm = [
  'northwind',
  'dana-contact',
  'northwind-pipeline',
  'sales',
  'northwind-project',
  'pricing-db',
  'seats-row',
  'intake',
] as const;
const calls = ['demo-call', 'demo-northwind', 'northwind', 'send-pricing', 'thursday', 'claude'] as const;

export const pages: readonly Page[] = [
  {
    id: 'home',
    label: 'Home',
    blurb: 'Le circuit entier. Un seul contexte, toutes les entités reliées.',
    ids: catalog.map((spec) => spec.id),
  },
  {
    id: 'mail',
    label: 'Mail',
    blurb: 'Le fil, le document et les conversations qu’il cite.',
    ids: mail,
  },
  {
    id: 'chat',
    label: 'Chat',
    blurb: 'Le canal, ses messages, le contact.',
    ids: chat,
  },
  {
    id: 'tasks',
    label: 'Tasks',
    blurb: 'La tâche, le projet et ce qui l’a créée.',
    ids: tasks,
  },
  {
    id: 'calendar',
    label: 'Calendar',
    blurb: 'L’événement, l’appel et la routine.',
    ids: calendar,
  },
  {
    id: 'docs',
    label: 'Docs',
    blurb: 'Le document et ce qui le mentionne.',
    ids: docs,
  },
  {
    id: 'crm',
    label: 'CRM',
    blurb: 'La société, le contact, le pipeline.',
    ids: crm,
  },
  {
    id: 'calls',
    label: 'Calls',
    blurb: 'L’appel et tout ce qu’il a nommé.',
    ids: calls,
  },
];

const byId = new Map(pages.map((page) => [page.id, page]));
const pageIds = new Set<string>(pages.map((page) => page.id));

export function pageOf(id: PageId) {
  const page = byId.get(id);
  if (!page) throw new Error(`Unknown page ${id}`);
  return page;
}

export function isPageId(id: string): id is PageId {
  return pageIds.has(id);
}
