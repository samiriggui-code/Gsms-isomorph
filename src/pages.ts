/** A page lists records from the one entity store. It does not own a copy. */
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
  ids: readonly string[];
};

export const pages: readonly Page[] = [
  /** Home is the aggregate dashboard, not a dump of every entity card. */
  { id: 'home', label: 'Home', ids: [] },
  {
    id: 'mail',
    label: 'Mail',
    ids: ['pricing-mail', 'helios-mail', 'meridian-mail', 'atlas-mail'],
  },
  {
    id: 'chat',
    label: 'Chat',
    ids: [
      'deals',
      'wins',
      'support',
      'eng-sales',
      'dana-chat',
      'helios-chat',
      'meridian-chat',
      'atlas-chat',
      'sofia-chat',
      'marc-chat',
      'lea-chat',
      'rollout-msg',
      'meridian-msg',
      'atlas-channel-msg',
    ],
  },
  {
    id: 'tasks',
    label: 'Tasks',
    ids: ['send-pricing', 'helios-task', 'meridian-task', 'atlas-task'],
  },
  {
    id: 'calendar',
    label: 'Calendar',
    ids: ['demo-northwind', 'helios-event', 'weekly-sync', 'thursday'],
  },
  {
    id: 'docs',
    label: 'Docs',
    ids: ['pricing-doc', 'helios-doc'],
  },
  {
    id: 'crm',
    label: 'Sales',
    ids: [
      'northwind',
      'helios',
      'meridian',
      'atlas',
      'dana-contact',
      'claire',
      'owen',
      'ines',
      'northwind-pipeline',
      'helios-pipeline',
      'meridian-pipeline',
      'atlas-pipeline',
      'sales',
      'success',
      'dana',
      'marc',
      'julia',
      'amir',
    ],
  },
  {
    id: 'calls',
    label: 'Calls',
    ids: ['demo-call', 'helios-call', 'meridian-call', 'atlas-call'],
  },
];

const byId = new Map(pages.map((page) => [page.id, page]));

export function pageOf(id: PageId) {
  const page = byId.get(id);
  if (!page) throw new Error(`Unknown page ${id}`);
  return page;
}
