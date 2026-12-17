export type Spec = {
  id: string;
  type: string;
  title: string;
  data: { kicker?: string; title?: string; meta?: string };
  width: number;
  height: number;
};

const entity = (id: string, kicker: string, title: string, meta: string): Spec => ({
  id,
  type: 'entity',
  title,
  data: { kicker, title, meta },
  width: 200,
  height: 74,
});

/** One card per entity. A view picks a subset and places it itself. */
export const catalog: Spec[] = [
  entity('dana', 'USER', 'Dana Whitfield', 'Contact owner'),
  entity('sales', 'TEAM', 'Sales', 'Northwind account'),
  entity('northwind-project', 'PROJECT', 'Northwind rollout', '6 seats'),
  entity('pricing-db', 'DATABASE', 'Pricing', 'Seats table'),
  entity('pricing-pr', 'PULL REQUEST', 'pricing-sheet', 'github.com'),
  {
    id: 'demo-northwind',
    type: 'calendar',
    title: 'Demo · Northwind',
    data: {},
    width: 300,
    height: 68,
  },
  { id: 'send-pricing', type: 'task', title: 'Send pricing to Dana', data: {}, width: 270, height: 78 },
  entity('intake', 'FORM', 'Seat count', 'Answers the row'),
  entity('seats-row', 'ROW', '6 seats', 'Dana’s team'),
  { id: 'demo-call', type: 'call', title: 'Demo call', data: {}, width: 360, height: 270 },
  { id: 'northwind', type: 'company', title: 'Northwind', data: {}, width: 270, height: 188 },
  entity('dana-contact', 'CONTACT', 'Dana Whitfield', 'northwind.co'),
  entity('thursday', 'ROUTINE', 'Thursday 10:00', 'Onboarding'),
  { id: 'claude', type: 'agent', title: 'Agent', data: {}, width: 360, height: 120 },
  entity('northwind-pipeline', 'PIPELINE', 'Rollout', 'Stage from the call'),
  { id: 'pricing-mail', type: 'mail', title: 'Pricing mail', data: {}, width: 360, height: 230 },
  entity('dana-chat', 'CHAT', 'Dana', 'Direct message'),
  { id: 'deals', type: 'channel', title: '# deals', data: {}, width: 270, height: 150 },
  entity('rollout-msg', 'MESSAGE', '6 seats', 'Posted in #deals'),
  { id: 'pricing-doc', type: 'doc', title: 'Northwind pricing.pdf', data: {}, width: 250, height: 64 },
];

const byId = new Map(catalog.map((spec) => [spec.id, spec]));

export function specOf(id: string) {
  return byId.get(id);
}

export function titleOf(id: string) {
  return byId.get(id)?.title ?? id;
}
