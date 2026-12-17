import { type ReactNode } from 'react';
import { Calendar, Paperclip, Send } from 'lucide-react';
import { cn } from './cn';
import {
  atLeast,
  headlines,
  stages,
  visibleTranscript,
  type Stage,
  useMacro,
} from './store';

type Box = { x: number; y: number; w: number; h: number };

const box = {
  calendar: { x: 392, y: 88, w: 348, h: 72 },
  call: { x: 392, y: 184, w: 380, h: 236 },
  crm: { x: 1040, y: 88, w: 328, h: 188 },
  tasks: { x: 1040, y: 300, w: 328, h: 124 },
  schedule: { x: 1040, y: 444, w: 328, h: 76 },
  email: { x: 352, y: 468, w: 440, h: 268 },
  chat: { x: 824, y: 528, w: 292, h: 188 },
} satisfies Record<string, Box>;

function mid(b: Box, side: 'top' | 'bottom' | 'left' | 'right') {
  if (side === 'top') return { x: b.x + b.w / 2, y: b.y };
  if (side === 'bottom') return { x: b.x + b.w / 2, y: b.y + b.h };
  if (side === 'left') return { x: b.x, y: b.y + b.h / 2 };
  return { x: b.x + b.w, y: b.y + b.h / 2 };
}

function Glass({
  box: b,
  show,
  children,
  className,
}: {
  box: Box;
  show: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        'absolute rounded-[22px] border border-white/45 bg-white/25 p-3.5 text-[13px] text-[#1c1915] shadow-[0_24px_50px_-28px_rgba(70,48,20,0.4),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-2xl transition duration-500',
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
        className,
      )}
      style={{ left: b.x, top: b.y, width: b.w, height: b.h }}
    >
      {children}
    </section>
  );
}

function Wire({
  from,
  to,
  show,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  show: boolean;
}) {
  const elbow = Math.abs(to.x - from.x) > 40 && Math.abs(to.y - from.y) > 24;
  const d = elbow
    ? `M ${from.x} ${from.y} H ${(from.x + to.x) / 2} V ${to.y} H ${to.x}`
    : `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
  return (
    <g className={cn('transition-opacity duration-500', show ? 'opacity-100' : 'opacity-0')}>
      <path d={d} fill="none" stroke="#1c1915" strokeOpacity="0.28" strokeWidth="1.25" />
      <circle cx={from.x} cy={from.y} r="3" fill="#1c1915" fillOpacity="0.45" />
      <circle cx={to.x} cy={to.y} r="3" fill="#1c1915" fillOpacity="0.45" />
    </g>
  );
}

function Mark() {
  return (
    <div className="flex items-center gap-2.5">
      <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden>
        <rect x="0" y="4" width="3.2" height="12" rx="1" fill="#1c1915" />
        <rect x="6.2" y="0" width="3.2" height="16" rx="1" fill="#1c1915" />
        <rect x="12.4" y="6" width="3.2" height="10" rx="1" fill="#1c1915" />
        <rect x="18.6" y="2" width="3.2" height="14" rx="1" fill="#1c1915" />
      </svg>
      <span className="text-[13px] font-semibold tracking-[0.22em]">ISOMORPH</span>
    </div>
  );
}

function Portrait() {
  return (
    <svg viewBox="0 0 160 112" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="room" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#efe2d4" />
          <stop offset="0.55" stopColor="#d5c3ae" />
          <stop offset="1" stopColor="#8ea18f" />
        </linearGradient>
      </defs>
      <rect width="160" height="112" fill="url(#room)" />
      <circle cx="118" cy="28" r="18" fill="#f3efe6" opacity="0.7" />
      <rect x="18" y="24" width="36" height="48" rx="4" fill="#efe8dc" opacity="0.55" />
      <circle cx="78" cy="58" r="22" fill="#e7d3c3" />
      <path d="M56 52c2-20 12-30 22-30s20 10 22 28c-8-8-36-8-44 2z" fill="#3d2b24" />
      <path d="M48 112c6-28 16-40 30-40s24 12 30 40" fill="#5e6d62" />
    </svg>
  );
}

const stepLabel: Record<Stage, string> = {
  call: 'Appel',
  context: 'Contexte',
  draft: 'Brouillon',
  sent: 'Envoyé',
};

export function MacroScene({ onStage }: { onStage: (stage: Stage) => void }) {
  const stage = useMacro((s) => s.stage);
  const lines = visibleTranscript(stage);
  const sent = stage === 'sent';

  return (
    <div className="relative h-full overflow-hidden bg-[#e7dfd2] font-[Arimo,sans-serif] text-[#1c1915] [color-scheme:light]">
      <div className="pointer-events-none absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-[#f0b089]/75 blur-3xl" />
      <div className="pointer-events-none absolute right-[-80px] top-[-60px] h-[460px] w-[460px] rounded-full bg-[#9eb8c9]/70 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-80px] left-[28%] h-[360px] w-[360px] rounded-full bg-[#e7c9a4]/80 blur-3xl" />

      <div className="absolute left-14 top-[88px] w-[280px]">
        <Mark />
        <h1 className="mt-8 whitespace-pre-line font-[Tinos,Georgia,serif] text-[52px] leading-[0.96] tracking-[-0.03em]">
          {headlines[stage]}
        </h1>
        <p className="mt-5 max-w-[240px] text-[13px] leading-relaxed text-[#1c1915]/60">
          Un seul état. L’appel, le CRM, les tâches et le mail lisent le même store.
        </p>
      </div>

      <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <Wire from={mid(box.calendar, 'bottom')} to={mid(box.call, 'top')} show />
        <Wire
          from={mid(box.call, 'right')}
          to={mid(box.crm, 'left')}
          show={atLeast(stage, 'context')}
        />
        <Wire
          from={mid(box.crm, 'bottom')}
          to={mid(box.tasks, 'top')}
          show={atLeast(stage, 'context')}
        />
        <Wire
          from={mid(box.tasks, 'bottom')}
          to={mid(box.schedule, 'top')}
          show={atLeast(stage, 'context')}
        />
        <Wire
          from={mid(box.call, 'bottom')}
          to={mid(box.email, 'top')}
          show={atLeast(stage, 'draft')}
        />
        <Wire
          from={mid(box.email, 'right')}
          to={mid(box.chat, 'left')}
          show={sent}
        />
      </svg>

      <Glass box={box.calendar} show>
        <div className="flex h-full items-center gap-3">
          <Calendar className="size-4 shrink-0 opacity-60" />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] text-[#1c1915]/50">Today · 10:00–10:30</div>
            <div className="truncate font-medium">Demo · Northwind</div>
          </div>
          <button
            type="button"
            onClick={() => onStage('context')}
            className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-[12px] shadow-sm"
          >
            Join
          </button>
        </div>
      </Glass>

      <Glass box={box.call} show className="flex flex-col">
        <div className="relative h-[104px] overflow-hidden rounded-xl">
          <Portrait />
          <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/75 px-2 py-0.5 text-[10px] backdrop-blur">
            <span className="size-1.5 rounded-full bg-rose-500" />
            REC 12:04
          </div>
          <div className="absolute bottom-2 left-2 rounded-full bg-black/45 px-2 py-0.5 text-[11px] text-white">
            Dana Whitfield
          </div>
          <div className="absolute right-2 bottom-2 rounded-lg bg-black/50 px-2 py-1 text-[10px] text-white">
            Jacob
          </div>
        </div>
        <div className="mt-2.5 text-[10px] font-medium tracking-[0.16em] text-[#1c1915]/45">
          TRANSCRIPT
        </div>
        <ul className="mt-1 space-y-1">
          {lines.map((line) => (
            <li key={line.text} className="flex gap-2 leading-snug">
              <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#1c1915]/10 text-[8px] font-semibold">
                {line.who[0]}
              </span>
              <span>{line.text}</span>
            </li>
          ))}
        </ul>
        {atLeast(stage, 'context') && (
          <div className="mt-auto flex items-center justify-between text-[11px] text-[#1c1915]/55">
            <span>Claude · reading 3 sources</span>
            <span>Northwind · CRM · tasks</span>
          </div>
        )}
      </Glass>

      <Glass box={box.crm} show={atLeast(stage, 'context')}>
        <div className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded-md bg-[#1c1915] text-[11px] font-semibold text-white">
            N
          </span>
          <div>
            <div className="font-medium leading-none">Northwind</div>
            <div className="text-[11px] text-[#1c1915]/45">company · northwind.co</div>
          </div>
        </div>
        <dl className="mt-3 space-y-1.5 text-[12px]">
          <Row k="Stage">
            <span className="rounded-full bg-emerald-700/10 px-2 py-0.5 text-[11px] text-emerald-800">
              Rollout
            </span>
          </Row>
          <Row k="Seats">6</Row>
          <Row k="Contact">Dana Whitfield</Row>
          <Row k="Last touch">Demo call · now</Row>
        </dl>
      </Glass>

      <Glass box={box.tasks} show={atLeast(stage, 'context')} className="space-y-2">
        <Task title="Send pricing to Dana" meta="Jacob · Today · From the call" />
        <Task title="Onboarding · Northwind" meta="Thu · 10:00–11:00 · Dana’s team · 6" />
      </Glass>

      <Glass box={box.schedule} show={atLeast(stage, 'context')}>
        <div className="flex h-full items-center gap-3">
          <span className="grid size-8 place-items-center rounded-lg bg-white/70 text-[10px] font-semibold">
            THU
          </span>
          <div>
            <div className="font-medium">Onboarding · Northwind</div>
            <div className="text-[11px] text-[#1c1915]/50">10:00–11:00 · 6 seats</div>
          </div>
        </div>
      </Glass>

      <Glass box={box.email} show={atLeast(stage, 'draft')} className="flex flex-col">
        <div className="flex items-center justify-between">
          <span className="text-[12px] text-[#1c1915]/55">New message</span>
          <span className="rounded-full bg-[#c4552a]/10 px-2 py-0.5 text-[11px] text-[#9a3e1c]">
            {sent ? 'Sent' : 'Drafted by Claude'}
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2 text-[12px]">
          <span className="text-[#1c1915]/45">To</span>
          <span className="rounded-full bg-white/70 px-2 py-0.5">Dana Whitfield</span>
        </div>
        <div className="mt-1.5 text-[13px] font-medium">Pricing for your team of six</div>
        <p className="mt-2 text-[12.5px] leading-relaxed text-[#1c1915]/80">
          Hi Dana, great talking today. Here’s pricing for your team of six, and you’re all set
          for Thursday’s onboarding at 10.
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/70 px-2 py-1 text-[11px]">
            <Paperclip className="size-3" />
            Northwind pricing.pdf
          </span>
          <button
            type="button"
            onClick={() => onStage('sent')}
            disabled={sent}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1c1915] px-3 py-1.5 text-[12px] text-white disabled:opacity-60"
          >
            <Send className="size-3" />
            {sent ? 'Sent' : 'Send'}
          </button>
        </div>
      </Glass>

      <Glass box={box.chat} show={sent}>
        <div className="text-[12px] font-medium"># deals</div>
        <p className="mt-2 leading-snug">
          <span className="font-medium">Isomorph</span>
          <span className="text-[#1c1915]/75">
            {' '}
            · Northwind is moving to 6 seats. The pricing draft is ready.
          </span>
        </p>
        <p className="mt-2 leading-snug">
          <span className="font-medium">Julia</span>
          <span className="text-[#1c1915]/75"> · On it. Starting the rollout plan.</span>
        </p>
      </Glass>

      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/45 bg-white/30 p-1 shadow-[0_16px_40px_-24px_rgba(70,48,20,0.45)] backdrop-blur-2xl">
        {stages.map((item) => (
          <button
            key={item}
            type="button"
            data-stage={item}
            onClick={() => onStage(item)}
            className={cn(
              'rounded-full px-3.5 py-1.5 text-[12px] transition',
              stage === item ? 'bg-[#1c1915] text-white' : 'text-[#1c1915]/70 hover:bg-white/70',
            )}
          >
            {stepLabel[item]}
          </button>
        ))}
      </div>
    </div>
  );
}

function Row({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-[#1c1915]/45">{k}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Task({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="flex gap-2">
      <span className="mt-0.5 size-3.5 shrink-0 rounded-full border border-[#1c1915]/25" />
      <div>
        <div className="font-medium leading-tight">{title}</div>
        <div className="text-[11px] text-[#1c1915]/45">{meta}</div>
      </div>
    </div>
  );
}
