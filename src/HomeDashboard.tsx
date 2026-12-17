import { useMemo, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from './cn';
import { dashboardSnapshot, type StageSlice } from './dashboard';
import type { PageId } from './pages';

function Panel({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={cn(
        'rounded-2xl border border-[#e4dfd6] bg-[#fbf9f6] shadow-[0_10px_28px_-18px_rgba(40,32,20,0.45)]',
        className,
      )}
    >
      {children}
    </section>
  );
}

function Donut({ slices, size = 168 }: { slices: StageSlice[]; size?: number }) {
  const total = slices.reduce((sum, slice) => sum + slice.count, 0) || 1;
  const radius = size / 2 - 10;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#efeae2" strokeWidth={18} />
      {slices.map((slice) => {
        const length = (slice.count / total) * circumference;
        const dash = `${length} ${circumference - length}`;
        const el = (
          <circle
            key={slice.stage}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={slice.color}
            strokeWidth={18}
            strokeDasharray={dash}
            strokeDashoffset={-offset}
            strokeLinecap="butt"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        );
        offset += length;
        return el;
      })}
      <text
        x="50%"
        y="48%"
        textAnchor="middle"
        className="fill-[#1c1915]"
        style={{ fontSize: 28, fontWeight: 600 }}
      >
        {total}
      </text>
      <text
        x="50%"
        y="62%"
        textAnchor="middle"
        className="fill-[#1c1915]/45"
        style={{ fontSize: 11, letterSpacing: '0.12em' }}
      >
        STAGES
      </text>
    </svg>
  );
}

function SeatsBars({
  clients,
  maxSeats,
}: {
  clients: ReturnType<typeof dashboardSnapshot>['clients'];
  maxSeats: number;
}) {
  return (
    <div className="space-y-3">
      {clients.map((client) => (
        <div key={client.id}>
          <div className="mb-1 flex items-center justify-between text-[12px]">
            <span className="font-medium">{client.title}</span>
            <span className="text-[#1c1915]/45">{client.seats} seats</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[#efeae2]">
            <div
              className="h-full rounded-full bg-[#1c1915]"
              style={{ width: `${Math.max(8, (client.seats / maxSeats) * 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function HomeDashboard() {
  const navigate = useNavigate();
  const data = useMemo(() => dashboardSnapshot(), []);
  const maxSeats = Math.max(...data.clients.map((client) => client.seats), 1);

  const openSection = (page: Exclude<PageId, 'home'>) => {
    navigate(`/graph/${page}`);
  };
  const openEntity = (page: Exclude<PageId, 'home'>, id: string) => {
    navigate(`/graph/${page}/${id}`);
  };

  return (
    <div className="h-full overflow-auto px-4 py-5 md:px-8 md:py-7">
      <header className="mb-6 max-w-6xl">
        <div className="text-[11px] font-medium tracking-[0.16em] text-[#1c1915]/40">HOME · DASHBOARD</div>
        <h1 className="mt-1 text-[28px] font-medium tracking-tight md:text-[34px]">
          Toute l’entreprise, une vue
        </h1>
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#1c1915]/55">
          Agrégat multi-clients des sections Macro. Chaque carte ouvre la vue globale isomorphe
          (équivalent d’une datatable), puis le détail en graphe.
        </p>
      </header>

      <div className="mb-5 grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
        {[
          { label: 'Clients', value: String(data.kpis.clients) },
          { label: 'Seats', value: String(data.kpis.seats) },
          { label: 'Calls', value: String(data.kpis.calls) },
          { label: 'Mails', value: String(data.kpis.mails) },
          { label: 'Drafts', value: String(data.kpis.drafts) },
          { label: 'Tasks', value: String(data.kpis.tasks) },
        ].map((kpi) => (
          <Panel key={kpi.label} className="px-4 py-3">
            <div className="text-[11px] tracking-[0.12em] text-[#1c1915]/40">{kpi.label.toUpperCase()}</div>
            <div className="mt-1 text-[26px] font-medium leading-none">{kpi.value}</div>
          </Panel>
        ))}
      </div>

      <div className="mb-5 grid max-w-6xl gap-4 lg:grid-cols-[1.1fr_1fr]">
        <Panel className="p-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <div className="text-[11px] tracking-[0.14em] text-[#1c1915]/40">PIPELINE</div>
              <h2 className="mt-1 text-[17px] font-medium">Stages par client</h2>
            </div>
            <button
              type="button"
              onClick={() => openSection('crm')}
              className="rounded-full border border-[#1c1915]/12 px-3 py-1 text-[12px]"
            >
              Ouvrir Sales
            </button>
          </div>
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
            <Donut slices={data.stages} />
            <ul className="w-full space-y-2.5">
              {data.stages.map((slice) => (
                <li key={slice.stage} className="flex items-center justify-between gap-3 text-[13px]">
                  <span className="inline-flex items-center gap-2">
                    <span className="size-2.5 rounded-full" style={{ background: slice.color }} />
                    {slice.stage}
                  </span>
                  <span className="text-[#1c1915]/50">
                    {slice.count} · {slice.seats} seats
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Panel>

        <Panel className="p-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <div className="text-[11px] tracking-[0.14em] text-[#1c1915]/40">SEATS</div>
              <h2 className="mt-1 text-[17px] font-medium">Répartition clients</h2>
            </div>
            <span className="text-[12px] text-[#1c1915]/45">{data.seatsTotal} total</span>
          </div>
          <SeatsBars clients={data.clients} maxSeats={maxSeats} />
        </Panel>
      </div>

      <div className="mb-5 max-w-6xl">
        <div className="mb-3 text-[11px] tracking-[0.14em] text-[#1c1915]/40">SECTIONS · VUES GLOBALES</div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {data.sections.map((section) => (
            <button
              key={section.page}
              type="button"
              onClick={() => openSection(section.page)}
              className="rounded-2xl border border-[#e4dfd6] bg-[#fbf9f6] px-4 py-3.5 text-left shadow-[0_10px_28px_-18px_rgba(40,32,20,0.45)] transition hover:border-[#1c1915]/25"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-medium">{section.label}</span>
                <span className="rounded-full bg-[#1c1915] px-2 py-0.5 text-[11px] text-[#f4f0e8]">
                  {section.count}
                </span>
              </div>
              <div className="mt-1.5 text-[12px] text-[#1c1915]/50">{section.hint}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5 grid max-w-6xl gap-4 lg:grid-cols-2">
        <Panel className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[17px] font-medium">Clients</h2>
            <button type="button" onClick={() => openSection('crm')} className="text-[12px] text-[#1c1915]/50">
              Sales →
            </button>
          </div>
          <ul className="space-y-2">
            {data.clients.map((client) => (
              <li key={client.id}>
                <button
                  type="button"
                  onClick={() => openEntity('crm', client.id)}
                  className="flex w-full items-center gap-3 rounded-xl border border-transparent px-2 py-2 text-left hover:border-[#e4dfd6] hover:bg-white/70"
                >
                  <span className="grid size-9 place-items-center rounded-lg bg-[#1c1915] text-[12px] font-semibold text-white">
                    {client.monogram}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 font-medium">
                      {client.title}
                      {client.flag ? (
                        <img src={client.flag} alt="" className="h-3 w-4 rounded-[2px] object-cover" />
                      ) : null}
                    </span>
                    <span className="block text-[11px] text-[#1c1915]/45">
                      {client.stage} · {client.seats} seats · {client.lastTouch}
                    </span>
                  </span>
                  {client.contactAvatar ? (
                    <img src={client.contactAvatar} alt="" className="size-7 rounded-full object-cover" />
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[17px] font-medium">Calls récents</h2>
            <button type="button" onClick={() => openSection('calls')} className="text-[12px] text-[#1c1915]/50">
              Calls →
            </button>
          </div>
          <ul className="space-y-2">
            {data.calls.map((call) => (
              <li key={call.id}>
                <button
                  type="button"
                  onClick={() => openEntity('calls', call.id)}
                  className="flex w-full items-center gap-3 rounded-xl border border-transparent px-2 py-2 text-left hover:border-[#e4dfd6] hover:bg-white/70"
                >
                  <img
                    src={call.guestAvatar ?? '/media/avatars/300-23.png'}
                    alt=""
                    className="size-10 rounded-xl object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{call.title}</span>
                    <span className="block text-[11px] text-[#1c1915]/45">
                      {call.guest} · {call.rec}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="mb-8 grid max-w-6xl gap-4 lg:grid-cols-3">
        <Panel className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[16px] font-medium">Mail</h2>
            <button type="button" onClick={() => openSection('mail')} className="text-[12px] text-[#1c1915]/50">
              Mail →
            </button>
          </div>
          <ul className="space-y-2.5">
            {data.mails.map((mail) => (
              <li key={mail.id}>
                <button
                  type="button"
                  onClick={() => openEntity('mail', mail.id)}
                  className="w-full rounded-xl px-1 py-1 text-left hover:bg-white/70"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[13px] font-medium">{mail.subject}</span>
                    <span
                      className={cn(
                        'shrink-0 rounded-full px-2 py-0.5 text-[10px]',
                        mail.sent ? 'bg-[#1c1915]/8 text-[#1c1915]/70' : 'bg-[#c4552a]/10 text-[#9a3e1c]',
                      )}
                    >
                      {mail.status ?? (mail.sent ? 'Sent' : 'Draft')}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#1c1915]/45">To {mail.to}</div>
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[16px] font-medium">Channels</h2>
            <button type="button" onClick={() => openSection('chat')} className="text-[12px] text-[#1c1915]/50">
              Chat →
            </button>
          </div>
          <ul className="space-y-2">
            {data.channels.map((channel) => (
              <li key={channel.id} className="flex items-center justify-between rounded-xl px-1 py-1.5">
                <span className="text-[13px] font-medium">{channel.title}</span>
                <span className="rounded-full bg-[#f0ebe3] px-2 py-0.5 text-[11px] text-[#1c1915]/55">
                  {channel.messages} msgs
                </span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[16px] font-medium">Tasks</h2>
            <button type="button" onClick={() => openSection('tasks')} className="text-[12px] text-[#1c1915]/50">
              Tasks →
            </button>
          </div>
          <ul className="space-y-2.5">
            {data.tasks.map((task) => (
              <li key={`${task.id}-${task.title}`}>
                <button
                  type="button"
                  onClick={() => openEntity('tasks', task.id)}
                  className="w-full rounded-xl px-1 py-1 text-left hover:bg-white/70"
                >
                  <div className="flex gap-2">
                    <span className="mt-1 size-3.5 shrink-0 rounded-full border border-emerald-700/40" />
                    <span>
                      <span className="block text-[13px] font-medium leading-tight">{task.title}</span>
                      <span className="block text-[11px] text-[#1c1915]/45">{task.meta}</span>
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
