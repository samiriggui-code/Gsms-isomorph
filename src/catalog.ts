export type Spec = {
  id: string;
  type: string;
  title: string;
  data: {
    kicker?: string;
    title?: string;
    meta?: string;
    monogram?: string;
    domain?: string;
    flag?: string;
    contact?: string;
    contactAvatar?: string;
    stage?: string;
    seats?: string;
    lastTouch?: string;
  };
  width: number;
  height: number;
};

const entity = (
  id: string,
  kicker: string,
  title: string,
  meta: string,
  size: { width?: number; height?: number } = {},
): Spec => ({
  id,
  type: 'entity',
  title,
  data: { kicker, title, meta },
  width: size.width ?? 200,
  height: size.height ?? 74,
});

const company = (
  id: string,
  title: string,
  data: Spec['data'],
): Spec => ({
  id,
  type: 'company',
  title,
  data: { title, ...data },
  width: 270,
  height: 188,
});

/** One card per entity. A view picks a subset and places it itself. */
export const catalog: Spec[] = [
  // —— Internal collaborators ——
  entity('dana', 'USER', 'Dana Whitfield', 'Contact · Northwind'),
  entity('jacob', 'USER', 'Jacob Reeves', 'AE · outbound'),
  entity('julia', 'USER', 'Julia Park', 'CS · rollout'),
  entity('marc', 'USER', 'Marc Chen', 'AE · enterprise'),
  entity('sofia', 'USER', 'Sofia Reyes', 'SE · demos'),
  entity('amir', 'USER', 'Amir Benali', 'CSM · EMEA'),
  entity('lea', 'USER', 'Léa Moreau', 'Ops · onboarding'),
  entity('sam', 'USER', 'Sam Okonkwo', 'Eng · pricing'),
  entity('sales', 'TEAM', 'Sales', '12 people · HQ'),
  entity('success', 'TEAM', 'Customer Success', 'EMEA + US'),
  entity('product', 'TEAM', 'Product', 'Agents & graph'),

  // —— Client 1: Northwind ——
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
  { id: 'send-pricing', type: 'task', title: 'Send pricing to Dana', data: {}, width: 270, height: 210 },
  entity('intake', 'FORM', 'Seat count', 'Answers the row'),
  entity('seats-row', 'ROW', '6 seats', 'Dana’s team'),
  { id: 'demo-call', type: 'call', title: 'Demo call', data: {}, width: 360, height: 270 },
  company('northwind', 'Northwind', {
    monogram: 'N',
    domain: 'northwind.co',
    flag: '/media/flags/united-states.svg',
    contact: 'Dana Whitfield',
    contactAvatar: '/media/avatars/300-23.png',
    stage: 'Rollout',
    seats: '6',
    lastTouch: 'Demo call · now',
  }),
  entity('dana-contact', 'CONTACT', 'Dana Whitfield', 'northwind.co'),
  entity('thursday', 'ROUTINE', 'Thursday 10:00', 'Onboarding NW'),
  { id: 'claude', type: 'agent', title: 'Agent', data: {}, width: 360, height: 120 },
  entity('northwind-pipeline', 'PIPELINE', 'Rollout', 'Stage from the call'),
  { id: 'pricing-mail', type: 'mail', title: 'Pricing mail', data: {}, width: 360, height: 230 },
  entity('dana-chat', 'CHAT', 'Dana', 'DM · Northwind'),
  { id: 'deals', type: 'channel', title: '# deals', data: { title: '# deals' }, width: 290, height: 210 },
  entity('rollout-msg', 'MESSAGE', '6 seats', 'Posted in #deals'),
  { id: 'pricing-doc', type: 'doc', title: 'Northwind pricing.pdf', data: {}, width: 250, height: 64 },

  // —— Client 2: Helios Biologics ——
  company('helios', 'Helios Biologics', {
    monogram: 'H',
    domain: 'helios.bio',
    flag: '/media/flags/france.svg',
    contact: 'Claire Dupont',
    contactAvatar: '/media/avatars/300-5.png',
    stage: 'Discovery',
    seats: '40',
    lastTouch: 'Discovery call · 1h',
  }),
  entity('claire', 'CONTACT', 'Claire Dupont', 'helios.bio · VP Ops'),
  entity('helios-project', 'PROJECT', 'Helios lab rollout', '40 seats · Paris'),
  entity('helios-pipeline', 'PIPELINE', 'Discovery', 'Lab compliance'),
  entity('helios-call', 'CALL', 'Discovery · Helios', 'Marc + Sofia · 42 min'),
  entity('helios-chat', 'CHAT', 'Claire', 'DM · compliance Qs'),
  entity('helios-task', 'TASK', 'Send MSA draft', 'Amir · Due Fri'),
  entity('helios-mail', 'MAIL', 'MSA · Helios', 'Drafted by Agent'),
  entity('helios-doc', 'DOC', 'Helios MSA.pdf', 'Legal · v0.3'),
  entity('helios-event', 'EVENT', 'Helios deep-dive', 'Tomorrow · 15:00'),

  // —— Client 3: Meridian Logistics ——
  company('meridian', 'Meridian Logistics', {
    monogram: 'M',
    domain: 'meridian.log',
    flag: '/media/flags/united-states.svg',
    contact: 'Owen Blake',
    contactAvatar: '/media/avatars/300-14.png',
    stage: 'Renewal',
    seats: '120',
    lastTouch: 'QBR · yesterday',
  }),
  entity('owen', 'CONTACT', 'Owen Blake', 'meridian.log · COO'),
  entity('meridian-project', 'PROJECT', 'Meridian fleet graph', '120 seats'),
  entity('meridian-pipeline', 'PIPELINE', 'Renewal', 'Q1 close'),
  entity('meridian-call', 'CALL', 'QBR · Meridian', 'Julia + Amir · 58 min'),
  entity('meridian-chat', 'CHAT', 'Owen', 'DM · seat expand'),
  entity('meridian-task', 'TASK', 'Prepare QBR deck', 'Julia · Today'),
  entity('meridian-mail', 'MAIL', 'Renewal terms', 'Sent · Owen'),
  entity('meridian-msg', 'MESSAGE', '+30 seats', 'Posted in #wins'),

  // —— Client 4: Atlas Retail ——
  company('atlas', 'Atlas Retail', {
    monogram: 'A',
    domain: 'atlas.store',
    flag: '/media/flags/france.svg',
    contact: 'Inès Lambert',
    contactAvatar: '/media/avatars/300-11.png',
    stage: 'Pilot',
    seats: '18',
    lastTouch: 'Pilot kickoff · Mon',
  }),
  entity('ines', 'CONTACT', 'Inès Lambert', 'atlas.store · CDO'),
  entity('atlas-project', 'PROJECT', 'Atlas store graph', '18 seats · Lyon'),
  entity('atlas-pipeline', 'PIPELINE', 'Pilot', '3 boutiques'),
  entity('atlas-call', 'CALL', 'Kickoff · Atlas', 'Léa + Sam · 31 min'),
  entity('atlas-chat', 'CHAT', 'Inès', 'DM · POS sync'),
  entity('atlas-task', 'TASK', 'Wire POS webhook', 'Sam · In progress'),
  entity('atlas-channel-msg', 'MESSAGE', 'Pilot live', 'Posted in #support'),

  // —— Shared collab surfaces ——
  entity('wins', 'CHANNEL', '# wins', 'CS + Sales'),
  entity('support', 'CHANNEL', '# support', '12 open threads'),
  entity('eng-sales', 'CHANNEL', '# eng-sales', 'Pricing PRs'),
  entity('sofia-chat', 'CHAT', 'Sofia', 'SE stand-up'),
  entity('marc-chat', 'CHAT', 'Marc', 'Enterprise queue'),
  entity('lea-chat', 'CHAT', 'Léa', 'Onboarding queue'),
  entity('weekly-sync', 'EVENT', 'Weekly sales sync', 'Today · 17:00'),
  entity('agent-helios', 'AGENT', 'Agent · Helios', 'Reading 4 sources'),
  entity('agent-meridian', 'AGENT', 'Agent · Meridian', 'Reading 3 sources'),
];

const byId = new Map(catalog.map((spec) => [spec.id, spec]));

export function specOf(id: string) {
  return byId.get(id);
}

export function titleOf(id: string) {
  return byId.get(id)?.title ?? id;
}
