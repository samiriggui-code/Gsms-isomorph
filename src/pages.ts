import { catalog } from './catalog';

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
  { id: 'home', label: 'Home', ids: catalog.map((spec) => spec.id) },
  { id: 'mail', label: 'Mail', ids: ['pricing-mail'] },
  { id: 'chat', label: 'Chat', ids: ['deals', 'dana-chat', 'rollout-msg'] },
  { id: 'tasks', label: 'Tasks', ids: ['send-pricing'] },
  { id: 'calendar', label: 'Calendar', ids: ['demo-northwind', 'thursday'] },
  { id: 'docs', label: 'Docs', ids: ['pricing-doc'] },
  {
    id: 'crm',
    label: 'Sales',
    ids: ['northwind', 'dana-contact', 'northwind-pipeline', 'sales', 'dana'],
  },
  { id: 'calls', label: 'Calls', ids: ['demo-call'] },
];

const byId = new Map(pages.map((page) => [page.id, page]));

export function pageOf(id: PageId) {
  const page = byId.get(id);
  if (!page) throw new Error(`Unknown page ${id}`);
  return page;
}
