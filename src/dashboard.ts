import { catalog, type Spec } from './catalog';
import { pages, type PageId } from './pages';

export type StageSlice = { stage: string; count: number; seats: number; color: string };
export type ClientRow = {
  id: string;
  title: string;
  monogram: string;
  flag?: string;
  stage: string;
  seats: number;
  lastTouch?: string;
  contact?: string;
  contactAvatar?: string;
};
export type SectionPulse = {
  page: Exclude<PageId, 'home'>;
  label: string;
  count: number;
  hint: string;
};
export type ChannelPulse = { id: string; title: string; messages: number };
export type MailPulse = { id: string; to?: string; subject?: string; sent: boolean; status?: string };
export type CallPulse = { id: string; title: string; guest?: string; guestAvatar?: string; rec?: string };
export type TaskPulse = { id: string; title: string; meta: string };

const STAGE_COLORS = ['#1c1915', '#5c5346', '#8a7a62', '#c4552a', '#3f6b4a', '#6b5a3f'];

function companies(): Spec[] {
  return catalog.filter((spec) => spec.type === 'company');
}

export function dashboardSnapshot() {
  const clients: ClientRow[] = companies().map((spec) => ({
    id: spec.id,
    title: spec.data.title ?? spec.title,
    monogram: spec.data.monogram ?? '?',
    flag: spec.data.flag,
    stage: spec.data.stage ?? '—',
    seats: Number(spec.data.seats ?? 0),
    lastTouch: spec.data.lastTouch,
    contact: spec.data.contact,
    contactAvatar: spec.data.contactAvatar,
  }));

  const seatsTotal = clients.reduce((sum, client) => sum + client.seats, 0);

  const stageMap = new Map<string, { count: number; seats: number }>();
  for (const client of clients) {
    const current = stageMap.get(client.stage) ?? { count: 0, seats: 0 };
    current.count += 1;
    current.seats += client.seats;
    stageMap.set(client.stage, current);
  }
  const stages: StageSlice[] = [...stageMap.entries()].map(([stage, value], index) => ({
    stage,
    count: value.count,
    seats: value.seats,
    color: STAGE_COLORS[index % STAGE_COLORS.length] ?? '#1c1915',
  }));

  const sectionOf = (page: Exclude<PageId, 'home'>): SectionPulse => {
    const entry = pages.find((item) => item.id === page);
    const count = entry?.ids.length ?? 0;
    const hints: Record<Exclude<PageId, 'home'>, string> = {
      mail: `${catalog.filter((s) => s.type === 'mail' && s.data.sent).length} sent · ${catalog.filter((s) => s.type === 'mail' && !s.data.sent).length} draft`,
      chat: `${catalog.filter((s) => s.type === 'channel').length} channels · DMs`,
      tasks: `${catalog.filter((s) => s.type === 'task').length} open`,
      calendar: `${catalog.filter((s) => s.type === 'calendar').length} upcoming`,
      docs: `${catalog.filter((s) => s.type === 'doc').length} files`,
      crm: `${clients.length} companies · pipelines`,
      calls: `${catalog.filter((s) => s.type === 'call').length} transcripts`,
    };
    return {
      page,
      label: entry?.label ?? page,
      count,
      hint: hints[page],
    };
  };

  const sections: SectionPulse[] = [
    sectionOf('crm'),
    sectionOf('calls'),
    sectionOf('mail'),
    sectionOf('chat'),
    sectionOf('tasks'),
    sectionOf('calendar'),
    sectionOf('docs'),
  ];

  const channels: ChannelPulse[] = catalog
    .filter((spec) => spec.type === 'channel')
    .map((spec) => ({
      id: spec.id,
      title: spec.data.title ?? spec.title,
      messages: spec.data.messages?.length ?? 0,
    }));

  const mails: MailPulse[] = catalog
    .filter((spec) => spec.type === 'mail')
    .map((spec) => ({
      id: spec.id,
      to: spec.data.to,
      subject: spec.data.subject,
      sent: Boolean(spec.data.sent),
      status: spec.data.status,
    }));

  const calls: CallPulse[] = catalog
    .filter((spec) => spec.type === 'call')
    .map((spec) => ({
      id: spec.id,
      title: spec.title,
      guest: spec.data.guest,
      guestAvatar: spec.data.guestAvatar,
      rec: spec.data.rec,
    }));

  const tasks: TaskPulse[] = catalog
    .filter((spec) => spec.type === 'task')
    .flatMap((spec) =>
      (spec.data.items ?? []).map((item) => ({
        id: spec.id,
        title: item.title,
        meta: item.meta,
      })),
    );

  return {
    clients,
    seatsTotal,
    stages,
    sections,
    channels,
    mails,
    calls,
    tasks,
    kpis: {
      clients: clients.length,
      seats: seatsTotal,
      calls: calls.length,
      mails: mails.length,
      drafts: mails.filter((mail) => !mail.sent).length,
      tasks: tasks.length,
      channels: channels.length,
    },
  };
}

export type DashboardSnapshot = ReturnType<typeof dashboardSnapshot>;
