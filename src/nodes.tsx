import { memo, type ReactNode, useState } from 'react';
import { Handle, Position, useNodeId } from '@xyflow/react';
import { cn } from './cn';
import { adminUser } from './macro/db';
import { signIn, useMacroSelect } from './macro/memory';
import { compose, join, send } from './macro/scene';

const dana = '/media/avatars/300-23.png';
const jacob = '/media/avatars/300-14.png';
const julia = '/media/avatars/300-5.png';
const marc = '/media/avatars/300-11.png';
const sofia = '/media/avatars/300-5.png';
const amir = '/media/avatars/300-14.png';
const lea = '/media/avatars/300-23.png';
const sam = '/media/avatars/300-11.png';

const faces: Record<string, string> = {
  Dana: dana,
  Jacob: jacob,
  Julia: julia,
  Marc: marc,
  Sofia: sofia,
  Amir: amir,
  Léa: lea,
  Sam: sam,
  Isomorph: dana,
  Claire: julia,
  Owen: jacob,
  Inès: marc,
};

const hidden = 'pointer-events-none !size-2 !min-h-0 !min-w-0 !border-0 !bg-transparent !opacity-0';

const sourceLabel: Record<string, string> = {
  'demo-call': 'Demo call transcript',
  northwind: 'Northwind CRM',
  'send-pricing': 'Send pricing to Dana',
  'helios-call': 'Helios discovery',
  helios: 'Helios CRM',
  'helios-task': 'Send MSA draft',
  'meridian-call': 'Meridian QBR',
  meridian: 'Meridian CRM',
  'meridian-task': 'QBR deck',
};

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
  const picked = useNodeId() === useMacroSelect((state) => state.selected);
  return (
    <div
      className={cn(
        'rounded-2xl border bg-[#fbf9f6] text-[13px] text-[#1c1915] shadow-[0_10px_28px_-18px_rgba(40,32,20,0.45)] transition duration-500',
        picked ? 'border-[#1c1915]/55' : 'border-[#e4dfd6]',
        show ? 'opacity-100' : 'pointer-events-none opacity-0',
        className,
      )}
    >
      {children}
    </div>
  );
}

export const CalendarNode = memo(function CalendarNode() {
  const live = useMacroSelect((state) => state.seats !== null);
  return (
    <Glass show className="flex h-[68px] w-[300px] items-center gap-3 px-3.5">
      <Handle id="out" type="source" position={Position.Bottom} className={hidden} />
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
        onMouseDown={(event) => event.stopPropagation()}
        onClick={(event) => {
          event.stopPropagation();
          void join();
        }}
        disabled={live}
        className="rounded-full border border-[#1c1915]/10 bg-white px-3 py-1 text-[12px] shadow-sm disabled:opacity-40"
      >
        Join
      </button>
    </Glass>
  );
});

export const CallNode = memo(function CallNode() {
  const lines = useMacroSelect((state) => state.lines);
  return (
    <Glass show className="w-[360px] p-3">
      <Handle id="in" type="target" position={Position.Top} className={hidden} />
      <Handle id="down" type="source" position={Position.Bottom} className={hidden} />
      <Handle id="seats" type="source" position={Position.Right} className={hidden} style={{ top: 174 }} />
      <Handle id="pricing" type="source" position={Position.Right} className={hidden} style={{ top: 197 }} />
      <Handle id="thursday" type="source" position={Position.Right} className={hidden} style={{ top: 221 }} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} style={{ top: 48 }} />
      <div className="relative h-[118px] overflow-hidden rounded-xl bg-[#ece7df]">
        <img src={dana} alt="" className="h-full w-full object-cover object-[center_18%]" />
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
      <ul className="mt-1 space-y-1.5 px-1 pb-1">
        {lines.map((line) => (
          <li key={line.text} className="flex items-center gap-2 leading-snug">
            <Face src={faces[line.who] ?? dana} className="size-4" />
            <span>{line.text}</span>
          </li>
        ))}
      </ul>
    </Glass>
  );
});

export const CompanyNode = memo(function CompanyNode({
  data,
  id,
}: {
  id?: string;
  data: {
    title?: string;
    monogram?: string;
    domain?: string;
    flag?: string;
    contact?: string;
    contactAvatar?: string;
    stage?: string;
    seats?: string;
    lastTouch?: string;
  };
}) {
  const live = useMacroSelect((state) => state.seats !== null);
  const liveStage = useMacroSelect((state) => state.stage);
  const liveSeats = useMacroSelect((state) => state.seats);
  const northwind = !id || id === 'northwind';
  const show = northwind ? live : true;
  const stage = northwind ? liveStage : data.stage;
  const seats = northwind ? liveSeats : data.seats;
  return (
    <Glass show={show} className="w-[270px] p-3.5">
      <Handle id="in" type="target" position={Position.Left} className={hidden} style={{ top: 108 }} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} />
      <Handle id="down" type="source" position={Position.Bottom} className={hidden} />
      <div className="flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-lg bg-[#1c1915] text-[12px] font-semibold text-white">
          {data.monogram ?? 'N'}
        </span>
        <div>
          <div className="flex items-center gap-1.5 font-medium leading-none">
            {data.title ?? 'Northwind'}
            {data.flag ? (
              <img src={data.flag} alt="" className="h-3 w-4 rounded-[2px] object-cover" />
            ) : null}
          </div>
          <div className="text-[11px] text-[#1c1915]/45">{data.domain ?? 'northwind.co'}</div>
        </div>
      </div>
      <dl className="mt-3 space-y-1.5 text-[12px]">
        <Row k="Stage">
          <span className="rounded-full bg-emerald-700/10 px-2 py-0.5 text-[11px] text-emerald-800">
            {stage}
          </span>
        </Row>
        <Row k="Seats">{seats}</Row>
        <Row k="Contact">
          <span className="inline-flex items-center gap-1.5">
            <Face src={data.contactAvatar ?? dana} className="size-4" />
            {data.contact ?? 'Dana Whitfield'}
          </span>
        </Row>
        <Row k="Last touch">{data.lastTouch ?? 'Demo call · now'}</Row>
      </dl>
    </Glass>
  );
});

export const TaskNode = memo(function TaskNode() {
  const tasks = useMacroSelect((state) => state.tasks);
  return (
    <Glass show={tasks.length > 0} className="w-[270px] space-y-2.5 p-3.5">
      <Handle id="in" type="target" position={Position.Left} className={hidden} style={{ top: 28 }} />
      <Handle id="up" type="target" position={Position.Top} className={hidden} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} />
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
});

export const ScheduleNode = memo(function ScheduleNode() {
  const show = useMacroSelect((state) =>
    state.mentions.some((mention) => mention.entity_id === 'onboarding'),
  );
  return (
    <Glass show={show} className="flex h-[72px] w-[270px] items-center gap-3 px-3.5">
      <Handle id="in" type="target" position={Position.Left} className={hidden} />
      <div className="grid size-9 place-items-center rounded-lg bg-[#1c1915] text-[9px] font-semibold tracking-wide text-white">
        THU
      </div>
      <div>
        <div className="font-medium leading-tight">Onboarding · Northwind</div>
        <div className="text-[11px] text-[#1c1915]/45">10:00–11:00 · 6 seats</div>
      </div>
    </Glass>
  );
});

export const AgentNode = memo(function AgentNode() {
  const mentions = useMacroSelect((state) => state.mentions);
  const mail = useMacroSelect((state) => state.mail);
  const sources = mentions.filter(
    (mention) => mention.source_entity_id === 'claude' && mention.entity_id !== 'pricing-mail',
  );
  const drafting = mail === null && sources.length > 0;
  return (
    <Glass show={sources.length > 0} className="w-[360px] p-3.5">
      <Handle id="in" type="target" position={Position.Top} className={hidden} />
      <Handle id="out" type="source" position={Position.Bottom} className={hidden} />
      <div className="flex items-center justify-between gap-3">
        <div className="text-[12px] font-medium">Agent · reading {sources.length} sources</div>
        {drafting && (
          <button
            type="button"
            onMouseDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              void compose();
            }}
            className="rounded-full bg-[#1c1915] px-3 py-1 text-[12px] text-white"
          >
            Draft
          </button>
        )}
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {sources.map((source) => (
          <span key={source.id} className="rounded-full bg-[#f0ebe3] px-2 py-0.5 text-[11px]">
            {sourceLabel[source.entity_id] ?? source.entity_type}
          </span>
        ))}
      </div>
    </Glass>
  );
});

export const MailNode = memo(function MailNode() {
  const mail = useMacroSelect((state) => state.mail);
  return (
    <Glass show={mail !== null} className="w-[360px] p-3.5">
      <Handle id="in" type="target" position={Position.Top} className={hidden} />
      <Handle id="chat" type="source" position={Position.Right} className={hidden} style={{ top: 48 }} />
      <Handle id="channel" type="source" position={Position.Right} className={hidden} style={{ top: 96 }} />
      <Handle id="docs" type="source" position={Position.Bottom} className={hidden} style={{ left: 250 }} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} style={{ top: 140 }} />
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-[#1c1915]/50">New message</span>
        <span className="rounded-full bg-[#c4552a]/10 px-2 py-0.5 text-[11px] text-[#9a3e1c]">
          {mail?.sent ? 'Sent' : 'Drafted by Claude'}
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
        {mail?.sent ? (
          <span className="rounded-full bg-[#1c1915] px-3 py-1.5 text-[12px] text-white">Sent</span>
        ) : (
          <button
            type="button"
            onMouseDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              void send();
            }}
            className="rounded-full bg-[#1c1915] px-3 py-1.5 text-[12px] text-white"
          >
            Send
          </button>
        )}
      </div>
    </Glass>
  );
});

export const DocNode = memo(function DocNode() {
  const show = useMacroSelect((state) =>
    state.mentions.some(
      (mention) => mention.entity_id === 'pricing-doc' && mention.source_entity_type === 'email_thread',
    ),
  );
  return (
    <Glass show={show} className="flex h-[64px] w-[250px] items-center gap-2 px-3.5">
      <Handle id="in" type="target" position={Position.Top} className={hidden} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} />
      <span className="grid size-8 place-items-center rounded-lg bg-[#f0ebe3] text-[10px] font-medium">PDF</span>
      <span className="font-medium">Northwind pricing.pdf</span>
    </Glass>
  );
});

export const ChannelNode = memo(function ChannelNode({
  data,
}: {
  data: { title?: string };
}) {
  const notes = useMacroSelect((state) => state.notes);
  const shown = notes.slice(0, 4);
  return (
    <Glass show={notes.length > 0} className="w-[290px] p-3.5">
      <Handle id="in" type="target" position={Position.Left} className={hidden} style={{ top: 36 }} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} />
      <div className="flex items-center justify-between gap-2">
        <div className="text-[12px] font-medium">{data.title ?? '# deals'}</div>
        <span className="rounded-full bg-[#f0ebe3] px-2 py-0.5 text-[10px] text-[#1c1915]/55">
          {notes.length} msgs
        </span>
      </div>
      {shown.map((note) => (
        <p key={`${note.author}-${note.content.slice(0, 24)}`} className="mt-2 flex gap-2 leading-snug">
          <Face src={faces[note.author] ?? dana} className="mt-0.5 size-4 shrink-0" />
          <span>
            <span className="font-medium">{note.author}</span>
            <span className="text-[#1c1915]/75"> · </span>
            <RichText content={note.content} />
          </span>
        </p>
      ))}
    </Glass>
  );
});

function RichText({ content }: { content: string }) {
  const parts = content.split(/(<m-[\w-]+>[\s\S]*?<\/m-[\w-]+>)/g);
  return parts.map((part, index) => {
    const body = part.match(/^<m-[\w-]+>([\s\S]*)<\/m-[\w-]+>$/);
    if (!body) return <span key={index}>{part}</span>;
    let label = 'mention';
    try {
      const data = JSON.parse(
        body[1].replace(/\\u003c/g, '<').replace(/\\u003e/g, '>').replace(/\\u0026/g, '&'),
      ) as { documentName?: string; blockName?: string };
      label = data.documentName || data.blockName || label;
    } catch {
      label = 'mention';
    }
    return (
      <span key={index} className="rounded-full bg-[#f0ebe3] px-1.5 py-0.5 text-[11px]">
        {label}
      </span>
    );
  });
}

export const SignInNode = memo(function SignInNode() {
  const [email, setEmail] = useState(adminUser.email);
  const [password, setPassword] = useState('');
  const [rejected, setRejected] = useState(false);
  return (
    <Glass show className="w-[320px] cursor-default px-4 py-3.5">
      <Handle id="out" type="source" position={Position.Right} className={hidden} />
      <div className="text-[10px] font-medium tracking-[0.14em] text-[#1c1915]/40">USER</div>
      <div className="mt-0.5 font-medium">{adminUser.name}</div>
      <form
        className="nodrag nopan mt-3 space-y-2"
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setRejected(!signIn(email, password));
        }}
      >
        <input
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-lg border border-[#e4dfd6] bg-white px-2.5 py-1.5 text-[13px] outline-none"
        />
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          placeholder="Mot de passe"
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded-lg border border-[#e4dfd6] bg-white px-2.5 py-1.5 text-[13px] outline-none"
        />
        {rejected ? <p className="text-[12px] text-[#8a3d32]">Ce n’est pas le compte admin.</p> : null}
        <button
          type="submit"
          className="rounded-full bg-[#1c1915] px-3 py-1 text-[12px] text-[#f4f0e8]"
        >
          Entrer
        </button>
        <p className="text-[11px] leading-relaxed text-[#1c1915]/45">
          {adminUser.email}
          <br />
          {adminUser.password}
        </p>
      </form>
    </Glass>
  );
});

export const EntityNode = memo(function EntityNode({
  data,
}: {
  data: { kicker: string; title: string; meta?: string };
}) {
  return (
    <Glass show className="w-[200px] px-3 py-2.5">
      <Handle id="in" type="target" position={Position.Left} className={hidden} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} />
      <Handle id="up" type="target" position={Position.Top} className={hidden} />
      <Handle id="down" type="source" position={Position.Bottom} className={hidden} />
      <div className="text-[10px] font-medium tracking-[0.14em] text-[#1c1915]/40">{data.kicker}</div>
      <div className="mt-0.5 font-medium leading-tight">{data.title}</div>
      {data.meta ? <div className="mt-0.5 text-[11px] text-[#1c1915]/50">{data.meta}</div> : null}
    </Glass>
  );
});

function Row({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-[#1c1915]/45">{k}</dt>
      <dd>{children}</dd>
    </div>
  );
}
