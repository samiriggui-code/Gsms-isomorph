import { type ReactNode } from 'react';
import { Handle, Position } from '@xyflow/react';
import { cn } from './cn';
import { atPhase, useGraph } from './graph';

const dana = '/media/avatars/300-23.png';
const jacob = '/media/avatars/300-14.png';
const julia = '/media/avatars/300-5.png';

function Face({ src, className }: { src: string; className?: string }) {
  return <img src={src} alt="" className={cn('rounded-full object-cover', className)} />;
}

function Glass({
  show,
  className,
  children,
}: {
  show: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[#e4dfd6] bg-[#fbf9f6] text-[13px] text-[#1c1915] shadow-[0_10px_28px_-18px_rgba(40,32,20,0.45)] transition duration-500',
        show ? 'opacity-100' : 'pointer-events-none opacity-0',
        className,
      )}
    >
      {children}
    </div>
  );
}

const dot = '!size-[7px] !border-[1.5px] !border-[#f4f0e8] !bg-[#1c1915]/55';

export function CalendarNode() {
  const join = useGraph((s) => s.join);
  const phase = useGraph((s) => s.phase);
  return (
    <Glass show className="flex h-[68px] w-[300px] items-center gap-3 px-3.5">
      <Handle type="source" position={Position.Bottom} className={dot} />
      <div className="min-w-0 flex-1">
        <div className="text-[11px] text-[#1c1915]/45">Today · 10:00–10:30</div>
        <div className="flex items-center gap-2 font-medium">
          <Face src={dana} className="size-4" />
          <Face src={jacob} className="-ml-1.5 size-4 ring-2 ring-[#fbf9f6]" />
          Demo · Northwind
        </div>
      </div>
      <button
        type="button"
        onClick={join}
        disabled={phase !== 'call'}
        className="rounded-full border border-[#1c1915]/10 bg-white px-3 py-1 text-[12px] shadow-sm disabled:opacity-40"
      >
        Join
      </button>
    </Glass>
  );
}

export function CallNode() {
  const lines = useGraph((s) => s.lines);
  const phase = useGraph((s) => s.phase);
  const face = { Dana: dana, Jacob: jacob };
  return (
    <Glass show className="w-[360px] p-3">
      <Handle type="target" position={Position.Top} className={dot} />
      <Handle id="crm" type="source" position={Position.Right} className={dot} style={{ top: 96 }} />
      <Handle id="down" type="source" position={Position.Bottom} className={dot} />
      <div className="relative h-[132px] overflow-hidden rounded-xl bg-[#ece7df]">
        <img src={dana} alt="" className="h-full w-full object-cover object-[center_20%]" />
        <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px]">
          <span className="size-1.5 rounded-full bg-rose-500" />
          REC 12:04
        </div>
        <div className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2 py-0.5 text-[11px] text-white">
          Dana Whitfield
        </div>
        <div className="absolute right-2 bottom-2 flex items-center gap-1.5 rounded-lg bg-black/60 px-1.5 py-1 text-[10px] text-white">
          <Face src={jacob} className="size-6" />
          Jacob
        </div>
      </div>
      <div className="mt-2.5 px-1 text-[10px] font-medium tracking-[0.16em] text-[#1c1915]/40">
        TRANSCRIPT
      </div>
      <ul className="mt-1 space-y-1 px-1 pb-1">
        {lines.map((line) => (
          <li key={line.text} className="flex items-center gap-2 leading-snug">
            <Face src={face[line.who]} className="size-4" />
            <span>{line.text}</span>
          </li>
        ))}
      </ul>
      {atPhase(phase, 'live') && (
        <div className="px-1 pb-1 text-[11px] text-[#1c1915]/45">
          Agent · transcript, CRM, task
        </div>
      )}
    </Glass>
  );
}

export function CompanyNode() {
  const phase = useGraph((s) => s.phase);
  const seats = useGraph((s) => s.seats);
  const stageName = useGraph((s) => s.stageName);
  const open = atPhase(phase, 'live') && seats !== null;
  return (
    <Glass show={open} className="w-[270px] p-3.5">
      <Handle type="target" position={Position.Left} className={dot} />
      <Handle type="source" position={Position.Bottom} className={dot} />
      <div className="flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-lg bg-[#1c1915] text-[12px] font-semibold text-white">
          N
        </span>
        <div>
          <div className="flex items-center gap-1.5 font-medium leading-none">
            Northwind
            <img src="/media/flags/united-states.svg" alt="" className="h-3 w-4 rounded-[2px] object-cover" />
          </div>
          <div className="text-[11px] text-[#1c1915]/45">northwind.co</div>
        </div>
      </div>
      <dl className="mt-3 space-y-1.5 text-[12px]">
        <Row k="Stage">
          <span className="rounded-full bg-emerald-700/10 px-2 py-0.5 text-[11px] text-emerald-800">
            {stageName}
          </span>
        </Row>
        <Row k="Seats">{seats}</Row>
        <Row k="Contact">
          <span className="inline-flex items-center gap-1.5">
            <Face src={dana} className="size-4" />
            Dana Whitfield
          </span>
        </Row>
        <Row k="Last touch">Demo call · now</Row>
      </dl>
    </Glass>
  );
}

export function TaskNode() {
  const tasks = useGraph((s) => s.tasks);
  const phase = useGraph((s) => s.phase);
  return (
    <Glass show={atPhase(phase, 'live')} className="w-[270px] space-y-2.5 p-3.5">
      <Handle type="target" position={Position.Top} className={dot} />
      <Handle type="source" position={Position.Bottom} className={dot} />
      {tasks.map((task) => (
        <div key={task.title} className="flex gap-2">
          <span className="mt-0.5 size-3.5 shrink-0 rounded-full border border-emerald-700/40" />
          <div>
            <div className="font-medium leading-tight">{task.title}</div>
            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#1c1915]/45">
              <Face src={jacob} className="size-3.5" />
              {task.meta}
            </div>
          </div>
        </div>
      ))}
    </Glass>
  );
}

export function ScheduleNode() {
  const phase = useGraph((s) => s.phase);
  return (
    <Glass show={atPhase(phase, 'live')} className="flex h-[72px] w-[270px] items-center gap-3 px-3.5">
      <Handle type="target" position={Position.Top} className={dot} />
      <div className="grid size-9 place-items-center rounded-lg bg-[#1c1915] text-[9px] font-semibold tracking-wide text-white">
        THU
      </div>
      <div>
        <div className="font-medium leading-tight">Onboarding · Northwind</div>
        <div className="text-[11px] text-[#1c1915]/45">10:00–11:00 · 6 seats</div>
      </div>
    </Glass>
  );
}

export function AgentNode() {
  const phase = useGraph((s) => s.phase);
  const compose = useGraph((s) => s.compose);
  return (
    <Glass show={atPhase(phase, 'live')} className="w-[360px] p-3.5">
      <Handle type="target" position={Position.Top} className={dot} />
      <Handle type="source" position={Position.Bottom} className={dot} />
      <div className="flex items-center justify-between gap-3">
        <div className="text-[12px] font-medium">Agent · reading 3 sources</div>
        {phase === 'live' && (
          <button
            type="button"
            onClick={compose}
            className="rounded-full bg-[#1c1915] px-3 py-1 text-[12px] text-white"
          >
            Draft
          </button>
        )}
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {['Demo call transcript', 'Northwind CRM', 'Send pricing to Dana'].map((chip) => (
          <span key={chip} className="rounded-full bg-[#f0ebe3] px-2 py-0.5 text-[11px]">
            {chip}
          </span>
        ))}
      </div>
    </Glass>
  );
}

export function MailNode() {
  const phase = useGraph((s) => s.phase);
  const mail = useGraph((s) => s.mail);
  const sent = useGraph((s) => s.sent);
  const send = useGraph((s) => s.send);
  const show = atPhase(phase, 'draft');
  return (
    <Glass show={show} className="w-[360px] p-3.5">
      <Handle type="target" position={Position.Top} className={dot} />
      <Handle type="source" position={Position.Right} className={dot} />
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-[#1c1915]/50">New message</span>
        <span className="rounded-full bg-[#c4552a]/10 px-2 py-0.5 text-[11px] text-[#9a3e1c]">
          {sent ? 'Sent' : 'Drafted by Claude'}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-2 text-[12px]">
        <span className="text-[#1c1915]/45">To</span>
        <Face src={dana} className="size-4" />
        Dana Whitfield
      </div>
      {mail && (
        <>
          <div className="mt-1.5 font-medium">{mail.subject}</div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-[#1c1915]/80">{mail.body}</p>
        </>
      )}
      <div className="mt-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#f0ebe3] px-2 py-1 text-[11px]">
          Northwind pricing.pdf
        </span>
        {sent ? (
          <span className="rounded-full bg-[#1c1915] px-3 py-1.5 text-[12px] text-white">Sent</span>
        ) : (
          <button
            type="button"
            onClick={send}
            className="rounded-full bg-[#1c1915] px-3 py-1.5 text-[12px] text-white"
          >
            Send
          </button>
        )}
      </div>
    </Glass>
  );
}

export function ChannelNode() {
  const notes = useGraph((s) => s.notes);
  const phase = useGraph((s) => s.phase);
  return (
    <Glass show={atPhase(phase, 'sent')} className="w-[260px] p-3.5">
      <Handle type="target" position={Position.Left} className={dot} />
      <div className="text-[12px] font-medium"># deals</div>
      {notes.map((note) => (
        <p key={note.author} className="mt-2 flex gap-2 leading-snug">
          <Face src={note.author === 'Julia' ? julia : dana} className="mt-0.5 size-4 shrink-0" />
          <span>
            <span className="font-medium">{note.author}</span>
            <span className="text-[#1c1915]/75"> · {note.text}</span>
          </span>
        </p>
      ))}
    </Glass>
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
