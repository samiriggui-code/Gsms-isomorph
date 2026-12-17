export type TranscriptLine = { who: string; text: string };
export type ChannelMessage = { author: string; content: string };
export type TaskItem = { title: string; meta: string; avatar?: string };

export type SpecData = {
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
  /** Call */
  guest?: string;
  guestAvatar?: string;
  host?: string;
  hostAvatar?: string;
  rec?: string;
  lines?: TranscriptLine[];
  /** Calendar */
  when?: string;
  faces?: string[];
  joinable?: boolean;
  /** Mail */
  to?: string;
  toAvatar?: string;
  subject?: string;
  body?: string;
  attachment?: string;
  sent?: boolean;
  status?: string;
  /** Channel */
  messages?: ChannelMessage[];
  /** Task */
  items?: TaskItem[];
  /** Agent */
  sources?: string[];
  /** Doc */
  label?: string;
};

export type Spec = {
  id: string;
  type: string;
  title: string;
  data: SpecData;
  width: number;
  height: number;
};

const A = {
  dana: '/media/avatars/300-23.png',
  jacob: '/media/avatars/300-14.png',
  julia: '/media/avatars/300-5.png',
  marc: '/media/avatars/300-11.png',
} as const;

const entity = (id: string, kicker: string, title: string, meta: string): Spec => ({
  id,
  type: 'entity',
  title,
  data: { kicker, title, meta },
  width: 200,
  height: 74,
});

const company = (id: string, title: string, data: SpecData): Spec => ({
  id,
  type: 'company',
  title,
  data: { title, ...data },
  width: 270,
  height: 188,
});

const call = (id: string, title: string, data: SpecData): Spec => ({
  id,
  type: 'call',
  title,
  data,
  width: 360,
  height: 270,
});

const mail = (id: string, title: string, data: SpecData): Spec => ({
  id,
  type: 'mail',
  title,
  data,
  width: 360,
  height: 230,
});

const channel = (id: string, title: string, messages: ChannelMessage[]): Spec => ({
  id,
  type: 'channel',
  title,
  data: { title, messages },
  width: 290,
  height: 210,
});

const calendar = (id: string, title: string, data: SpecData): Spec => ({
  id,
  type: 'calendar',
  title,
  data: { title, ...data },
  width: 300,
  height: 68,
});

const task = (id: string, title: string, items: TaskItem[]): Spec => ({
  id,
  type: 'task',
  title,
  data: { items },
  width: 270,
  height: Math.max(78, 28 + items.length * 48),
});

const agent = (id: string, title: string, sources: string[]): Spec => ({
  id,
  type: 'agent',
  title,
  data: { title, sources },
  width: 360,
  height: 120,
});

const doc = (id: string, title: string): Spec => ({
  id,
  type: 'doc',
  title,
  data: { label: title },
  width: 250,
  height: 64,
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
  calendar('demo-northwind', 'Demo · Northwind', {
    when: 'Today · 10:00–10:30',
    faces: [A.dana, A.jacob],
    joinable: true,
  }),
  task('send-pricing', 'Send pricing to Dana', [
    { title: 'Send pricing to Dana', meta: 'Jacob · Today · From the call', avatar: A.jacob },
  ]),
  entity('intake', 'FORM', 'Seat count', 'Answers the row'),
  entity('seats-row', 'ROW', '6 seats', 'Dana’s team'),
  call('demo-call', 'Demo · Northwind', {
    guest: 'Dana Whitfield',
    guestAvatar: A.dana,
    host: 'Jacob',
    hostAvatar: A.jacob,
    rec: 'REC 12:04',
    lines: [
      { who: 'Dana', text: 'Let’s roll it out to all six of us.' },
      { who: 'Jacob', text: 'Great, I’ll send pricing today.' },
      { who: 'Dana', text: 'Can onboarding start Thursday?' },
    ],
  }),
  company('northwind', 'Northwind', {
    monogram: 'N',
    domain: 'northwind.co',
    flag: '/media/flags/united-states.svg',
    contact: 'Dana Whitfield',
    contactAvatar: A.dana,
    stage: 'Rollout',
    seats: '6',
    lastTouch: 'Demo call · now',
  }),
  entity('dana-contact', 'CONTACT', 'Dana Whitfield', 'northwind.co'),
  entity('thursday', 'ROUTINE', 'Thursday 10:00', 'Onboarding NW'),
  agent('claude', 'Agent · Northwind', ['Demo call transcript', 'Northwind CRM', 'Send pricing to Dana']),
  entity('northwind-pipeline', 'PIPELINE', 'Rollout', 'Stage from the call'),
  mail('pricing-mail', 'Pricing · Northwind', {
    to: 'Dana Whitfield',
    toAvatar: A.dana,
    subject: 'Pricing for your team of six',
    body: 'Hi Dana, great talking today. Here’s pricing for your team of six, and you’re all set for Thursday’s onboarding at 10.',
    attachment: 'Northwind pricing.pdf',
    sent: true,
    status: 'Sent',
  }),
  entity('dana-chat', 'CHAT', 'Dana', 'DM · Northwind'),
  channel('deals', '# deals', [
    { author: 'Isomorph', content: 'Northwind is moving to 6 seats. The pricing draft is ready.' },
    { author: 'Julia', content: 'On it. Starting the rollout plan.' },
    { author: 'Marc', content: 'Helios wants 40 seats with lab compliance language.' },
    { author: 'Sofia', content: 'Deep-dive booked tomorrow 15:00.' },
  ]),
  entity('rollout-msg', 'MESSAGE', '6 seats', 'Posted in #deals'),
  doc('pricing-doc', 'Northwind pricing.pdf'),

  // —— Client 2: Helios Biologics ——
  company('helios', 'Helios Biologics', {
    monogram: 'H',
    domain: 'helios.bio',
    flag: '/media/flags/france.svg',
    contact: 'Claire Dupont',
    contactAvatar: A.julia,
    stage: 'Discovery',
    seats: '40',
    lastTouch: 'Discovery call · 1h',
  }),
  entity('claire', 'CONTACT', 'Claire Dupont', 'helios.bio · VP Ops'),
  entity('helios-project', 'PROJECT', 'Helios lab rollout', '40 seats · Paris'),
  entity('helios-pipeline', 'PIPELINE', 'Discovery', 'Lab compliance'),
  call('helios-call', 'Discovery · Helios', {
    guest: 'Claire Dupont',
    guestAvatar: A.julia,
    host: 'Marc',
    hostAvatar: A.marc,
    rec: 'REC 42:18',
    lines: [
      { who: 'Claire', text: 'We need compliance language for the Paris lab.' },
      { who: 'Marc', text: 'Sofia can walk you through the MSA tomorrow.' },
      { who: 'Claire', text: 'If that lands, we start at 40 seats.' },
    ],
  }),
  entity('helios-chat', 'CHAT', 'Claire', 'DM · compliance Qs'),
  task('helios-task', 'Send MSA draft', [
    { title: 'Send MSA draft · Helios', meta: 'Amir · Due Fri · Discovery', avatar: A.jacob },
  ]),
  mail('helios-mail', 'MSA · Helios', {
    to: 'Claire Dupont',
    toAvatar: A.julia,
    subject: 'Helios MSA — lab compliance draft',
    body: 'Claire, attached is the MSA with the Paris lab clauses we discussed on the discovery call. Happy to iterate before Friday.',
    attachment: 'Helios MSA.pdf',
    sent: false,
    status: 'Drafted by Agent',
  }),
  doc('helios-doc', 'Helios MSA.pdf'),
  calendar('helios-event', 'Helios deep-dive', {
    when: 'Tomorrow · 15:00–16:00',
    faces: [A.julia, A.marc],
  }),
  agent('agent-helios', 'Agent · Helios', [
    'Helios discovery',
    'Helios CRM',
    'Send MSA draft',
    'MSA thread',
  ]),

  // —— Client 3: Meridian Logistics ——
  company('meridian', 'Meridian Logistics', {
    monogram: 'M',
    domain: 'meridian.log',
    flag: '/media/flags/united-states.svg',
    contact: 'Owen Blake',
    contactAvatar: A.jacob,
    stage: 'Renewal',
    seats: '120',
    lastTouch: 'QBR · yesterday',
  }),
  entity('owen', 'CONTACT', 'Owen Blake', 'meridian.log · COO'),
  entity('meridian-project', 'PROJECT', 'Meridian fleet graph', '120 seats'),
  entity('meridian-pipeline', 'PIPELINE', 'Renewal', 'Q1 close'),
  call('meridian-call', 'QBR · Meridian', {
    guest: 'Owen Blake',
    guestAvatar: A.jacob,
    host: 'Julia',
    hostAvatar: A.julia,
    rec: 'REC 58:02',
    lines: [
      { who: 'Owen', text: 'We want thirty more seats across the fleet.' },
      { who: 'Julia', text: 'Amir will send renewal terms tonight.' },
      { who: 'Owen', text: 'If pricing holds, we close this quarter.' },
    ],
  }),
  entity('meridian-chat', 'CHAT', 'Owen', 'DM · seat expand'),
  task('meridian-task', 'Prepare QBR deck', [
    { title: 'Prepare QBR deck · Meridian', meta: 'Julia · Today · Renewal', avatar: A.julia },
  ]),
  mail('meridian-mail', 'Renewal · Meridian', {
    to: 'Owen Blake',
    toAvatar: A.jacob,
    subject: 'Meridian renewal — +30 seats',
    body: 'Owen, thanks for the QBR. Here are renewal terms for 150 seats total, with the fleet discount we discussed.',
    attachment: 'Meridian renewal.pdf',
    sent: true,
    status: 'Sent',
  }),
  entity('meridian-msg', 'MESSAGE', '+30 seats', 'Posted in #wins'),
  agent('agent-meridian', 'Agent · Meridian', ['Meridian QBR', 'Meridian CRM', 'QBR deck']),

  // —— Client 4: Atlas Retail ——
  company('atlas', 'Atlas Retail', {
    monogram: 'A',
    domain: 'atlas.store',
    flag: '/media/flags/france.svg',
    contact: 'Inès Lambert',
    contactAvatar: A.marc,
    stage: 'Pilot',
    seats: '18',
    lastTouch: 'Pilot kickoff · Mon',
  }),
  entity('ines', 'CONTACT', 'Inès Lambert', 'atlas.store · CDO'),
  entity('atlas-project', 'PROJECT', 'Atlas store graph', '18 seats · Lyon'),
  entity('atlas-pipeline', 'PIPELINE', 'Pilot', '3 boutiques'),
  call('atlas-call', 'Kickoff · Atlas', {
    guest: 'Inès Lambert',
    guestAvatar: A.marc,
    host: 'Léa',
    hostAvatar: A.dana,
    rec: 'REC 31:44',
    lines: [
      { who: 'Inès', text: 'Three boutiques go live this week.' },
      { who: 'Léa', text: 'Sam is wiring the POS webhook today.' },
      { who: 'Inès', text: 'Then we expand to the full Lyon cluster.' },
    ],
  }),
  entity('atlas-chat', 'CHAT', 'Inès', 'DM · POS sync'),
  task('atlas-task', 'Wire POS webhook', [
    { title: 'Wire POS webhook · Atlas', meta: 'Sam · In progress · Pilot', avatar: A.marc },
  ]),
  mail('atlas-mail', 'Pilot · Atlas', {
    to: 'Inès Lambert',
    toAvatar: A.marc,
    subject: 'Atlas pilot kickoff — POS sync',
    body: 'Inès, recap from kickoff: three boutiques live, POS webhook in progress, Lyon cluster next.',
    attachment: 'Atlas pilot plan.pdf',
    sent: true,
    status: 'Sent',
  }),
  entity('atlas-channel-msg', 'MESSAGE', 'Pilot live', 'Posted in #support'),
  agent('agent-atlas', 'Agent · Atlas', ['Atlas kickoff', 'Atlas CRM', 'POS webhook']),

  // —— Shared collab surfaces ——
  channel('wins', '# wins', [
    { author: 'Amir', content: 'Meridian QBR: +30 seats on the table.' },
    { author: 'Julia', content: 'Renewal terms sent to Owen.' },
  ]),
  channel('support', '# support', [
    { author: 'Léa', content: 'Atlas pilot live in 3 boutiques. POS sync next.' },
    { author: 'Sam', content: 'Webhook PR open — need store IDs from Inès.' },
  ]),
  channel('eng-sales', '# eng-sales', [
    { author: 'Sam', content: 'Pricing PR open — eng-sales please review.' },
    { author: 'Jacob', content: 'Northwind sheet looks good to merge.' },
  ]),
  entity('sofia-chat', 'CHAT', 'Sofia', 'SE stand-up'),
  entity('marc-chat', 'CHAT', 'Marc', 'Enterprise queue'),
  entity('lea-chat', 'CHAT', 'Léa', 'Onboarding queue'),
  calendar('weekly-sync', 'Weekly sales sync', {
    when: 'Today · 17:00–17:30',
    faces: [A.jacob, A.marc, A.julia],
  }),
];

const byId = new Map(catalog.map((spec) => [spec.id, spec]));

export function specOf(id: string) {
  return byId.get(id);
}

export function titleOf(id: string) {
  return byId.get(id)?.title ?? id;
}
