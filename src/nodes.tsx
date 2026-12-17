import { memo, type ReactNode, useState } from 'react';
import { Handle, Position, useNodeId } from '@xyflow/react';
import { cn } from './cn';
import type { SpecData } from './catalog';
import { adminUser } from './macro/db';
import { signIn, useMacroSelect } from './macro/memory';
import { compose, join, send } from './macro/scene';

const dana = '/media/avatars/300-23.png';
const jacob = '/media/avatars/300-14.png';
const julia = '/media/avatars/300-5.png';
const marc = '/media/avatars/300-11.png';

const faces: Record<string, string> = {
  Dana: dana,
  Jacob: jacob,
  Julia: julia,
  Marc: marc,
  Sofia: julia,
  Amir: jacob,
  Léa: dana,
  Sam: marc,
  Isomorph: dana,
  Claire: julia,
  Owen: jacob,
  Inès: marc,
};

const hidden = 'pointer-events-none !size-2 !min-h-0 !min-w-0 !border-0 !bg-transparent !opacity-0';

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

export const CalendarNode = memo(function CalendarNode({
  id,
  data,
}: {
  id?: string;
  data: SpecData;
}) {
  const live = useMacroSelect((state) => state.seats !== null);
  const joinable = Boolean(data.joinable) && id === 'demo-northwind';
  return (
    <Glass show className="flex h-[68px] w-[300px] items-center gap-3 px-3.5">
      <Handle id="out" type="source" position={Position.Bottom} className={hidden} />
      <div className="min-w-0 flex-1">
        <div className="text-[11px] text-[#1c1915]/45">{data.when ?? 'Today'}</div>
        <div className="flex items-center gap-2 font-medium">
          {(data.faces ?? [dana]).map((src, index) => (
            <Face
              key={`${src}-${index}`}
              src={src}
              className={cn('size-4', index > 0 && '-ml-1.5 ring-2 ring-[#fbf9f6]')}
            />
          ))}
          {data.title ?? 'Event'}
        </div>
      </div>
      {joinable ? (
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
      ) : null}
    </Glass>
  );
});

export const CallNode = memo(function CallNode({
  id,
  data,
}: {
  id?: string;
  data: SpecData;
}) {
  const liveLines = useMacroSelect((state) => state.lines);
  const lines =
    id === 'demo-call' && liveLines.length > 0
      ? liveLines.map((line) => ({ who: line.who, text: line.text }))
      : (data.lines ?? []);
  return (
    <Glass show className="w-[360px] p-3">
      <Handle id="in" type="target" position={Position.Top} className={hidden} />
      <Handle id="down" type="source" position={Position.Bottom} className={hidden} />
      <Handle id="seats" type="source" position={Position.Right} className={hidden} style={{ top: 174 }} />
      <Handle id="pricing" type="source" position={Position.Right} className={hidden} style={{ top: 197 }} />
      <Handle id="thursday" type="source" position={Position.Right} className={hidden} style={{ top: 221 }} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} style={{ top: 48 }} />
      <div className="relative h-[118px] overflow-hidden rounded-xl bg-[#ece7df]">
        <img
          src={data.guestAvatar ?? dana}
          alt=""
          className="h-full w-full object-cover object-[center_18%]"
        />
        <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px]">
          <span className="size-1.5 rounded-full bg-rose-500" />
          {data.rec ?? 'REC'}
        </div>
        <div className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2 py-0.5 text-[11px] text-white">
          {data.guest ?? 'Guest'}
        </div>
        <div className="absolute right-2 bottom-2 flex items-center gap-1.5 rounded-lg bg-black/60 px-1.5 py-1 text-[10px] text-white">
          <Face src={data.hostAvatar ?? jacob} className="size-6" />
          {data.host ?? 'Host'}
        </div>
      </div>
      <div className="mt-2.5 px-1 text-[10px] font-medium tracking-[0.16em] text-[#1c1915]/40">
        TRANSCRIPT
      </div>
      <ul className="mt-1 space-y-1.5 px-1 pb-1">
        {lines.map((line) => (
          <li key={`${line.who}-${line.text}`} className="flex items-center gap-2 leading-snug">
            <Face src={faces[line.who] ?? data.guestAvatar ?? dana} className="size-4" />
            <span>{line.text}</span>
          </li>
        ))}
      </ul>
    </Glass>
  );
});

export const CompanyNode = memo(function CompanyNode({
  data,
}: {
  id?: string;
  data: SpecData;
}) {
  return (
    <Glass show className="w-[270px] p-3.5">
      <Handle id="in" type="target" position={Position.Left} className={hidden} style={{ top: 108 }} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} />
      <Handle id="down" type="source" position={Position.Bottom} className={hidden} />
      <div className="flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-lg bg-[#1c1915] text-[12px] font-semibold text-white">
          {data.monogram ?? '?'}
        </span>
        <div>
          <div className="flex items-center gap-1.5 font-medium leading-none">
            {data.title ?? 'Company'}
            {data.flag ? (
              <img src={data.flag} alt="" className="h-3 w-4 rounded-[2px] object-cover" />
            ) : null}
          </div>
          <div className="text-[11px] text-[#1c1915]/45">{data.domain}</div>
        </div>
      </div>
      <dl className="mt-3 space-y-1.5 text-[12px]">
        <Row k="Stage">
          <span className="rounded-full bg-emerald-700/10 px-2 py-0.5 text-[11px] text-emerald-800">
            {data.stage}
          </span>
        </Row>
        <Row k="Seats">{data.seats}</Row>
        <Row k="Contact">
          <span className="inline-flex items-center gap-1.5">
            <Face src={data.contactAvatar ?? dana} className="size-4" />
            {data.contact}
          </span>
        </Row>
        <Row k="Last touch">{data.lastTouch}</Row>
      </dl>
    </Glass>
  );
});

export const TaskNode = memo(function TaskNode({ data }: { data: SpecData }) {
  const items = data.items ?? [];
  return (
    <Glass show={items.length > 0} className="w-[270px] space-y-2.5 p-3.5">
      <Handle id="in" type="target" position={Position.Left} className={hidden} style={{ top: 28 }} />
      <Handle id="up" type="target" position={Position.Top} className={hidden} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} />
      {items.map((task) => (
        <div key={task.title} className="flex gap-2">
          <span className="mt-0.5 size-3.5 shrink-0 rounded-full border border-emerald-700/40" />
          <div>
            <div className="font-medium leading-tight">{task.title}</div>
            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#1c1915]/45">
              <Face src={task.avatar ?? jacob} className="size-3.5" />
              {task.meta}
            </div>
          </div>
        </div>
      ))}
    </Glass>
  );
});

export const AgentNode = memo(function AgentNode({
  id,
  data,
}: {
  id?: string;
  data: SpecData;
}) {
  const mentions = useMacroSelect((state) => state.mentions);
  const mail = useMacroSelect((state) => state.mail);
  const linked = mentions.some((mention) => mention.source_entity_id === id);
  const sources = data.sources ?? [];
  const drafting = id === 'claude' && mail === null && linked;
  return (
    <Glass show={sources.length > 0} className="w-[360px] p-3.5">
      <Handle id="in" type="target" position={Position.Top} className={hidden} />
      <Handle id="out" type="source" position={Position.Bottom} className={hidden} />
      <div className="flex items-center justify-between gap-3">
        <div className="text-[12px] font-medium">
          {data.title ?? 'Agent'} · reading {sources.length} sources
        </div>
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
          <span key={source} className="rounded-full bg-[#f0ebe3] px-2 py-0.5 text-[11px]">
            {source}
          </span>
        ))}
      </div>
    </Glass>
  );
});

export const MailNode = memo(function MailNode({
  id,
  data,
}: {
  id?: string;
  data: SpecData;
}) {
  const liveMail = useMacroSelect((state) => state.mail);
  const interactive = id === 'pricing-mail';
  const subject = interactive && liveMail ? liveMail.subject : data.subject;
  const body = interactive && liveMail ? liveMail.body : data.body;
  const sent = interactive && liveMail ? liveMail.sent : Boolean(data.sent);
  const status = sent ? 'Sent' : (data.status ?? 'Draft');
  const show = interactive ? liveMail !== null : true;
  return (
    <Glass show={show} className="w-[360px] p-3.5">
      <Handle id="in" type="target" position={Position.Top} className={hidden} />
      <Handle id="chat" type="source" position={Position.Right} className={hidden} style={{ top: 48 }} />
      <Handle id="channel" type="source" position={Position.Right} className={hidden} style={{ top: 96 }} />
      <Handle id="docs" type="source" position={Position.Bottom} className={hidden} style={{ left: 250 }} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} style={{ top: 140 }} />
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-[#1c1915]/50">New message</span>
        <span className="rounded-full bg-[#c4552a]/10 px-2 py-0.5 text-[11px] text-[#9a3e1c]">
          {status}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-2 text-[12px]">
        <span className="text-[#1c1915]/45">To</span>
        <Face src={data.toAvatar ?? dana} className="size-4" />
        {data.to}
      </div>
      <div className="mt-1.5 font-medium">{subject}</div>
      <p className="mt-2 text-[12.5px] leading-relaxed text-[#1c1915]/80">{body}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#f0ebe3] px-2 py-1 text-[11px]">
          {data.attachment}
        </span>
        {sent ? (
          <span className="rounded-full bg-[#1c1915] px-3 py-1.5 text-[12px] text-white">Sent</span>
        ) : interactive ? (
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
        ) : (
          <span className="rounded-full border border-[#1c1915]/15 px-3 py-1.5 text-[12px]">Draft</span>
        )}
      </div>
    </Glass>
  );
});

export const DocNode = memo(function DocNode({ data }: { data: SpecData }) {
  return (
    <Glass show className="flex h-[64px] w-[250px] items-center gap-2 px-3.5">
      <Handle id="in" type="target" position={Position.Top} className={hidden} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} />
      <span className="grid size-8 place-items-center rounded-lg bg-[#f0ebe3] text-[10px] font-medium">PDF</span>
      <span className="font-medium">{data.label ?? data.title ?? 'Document'}</span>
    </Glass>
  );
});

export const ChannelNode = memo(function ChannelNode({ data }: { data: SpecData }) {
  const messages = data.messages ?? [];
  return (
    <Glass show={messages.length > 0} className="w-[290px] p-3.5">
      <Handle id="in" type="target" position={Position.Left} className={hidden} style={{ top: 36 }} />
      <Handle id="out" type="source" position={Position.Right} className={hidden} />
      <div className="flex items-center justify-between gap-2">
        <div className="text-[12px] font-medium">{data.title ?? '# channel'}</div>
        <span className="rounded-full bg-[#f0ebe3] px-2 py-0.5 text-[10px] text-[#1c1915]/55">
          {messages.length} msgs
        </span>
      </div>
      {messages.map((note) => (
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
