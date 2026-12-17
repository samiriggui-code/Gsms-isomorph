import { type ReactNode } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Calendar, Paperclip, Send } from 'lucide-react';
import { cn } from './cn';
import { useGraph } from './graph';
import { referencedDocs } from './macro/seed';

function Glass({
  dim,
  className,
  children,
}: {
  dim?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'rounded-[22px] border border-white/45 bg-white/25 p-3.5 text-[13px] text-[#1c1915] shadow-[0_24px_50px_-28px_rgba(70,48,20,0.4),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-2xl',
        dim && 'opacity-40',
        className,
      )}
    >
      {children}
    </div>
  );
}

const handle = '!size-2 !border-0 !bg-[#1c1915]/50';

export function CalendarNode() {
  const join = useGraph((s) => s.join);
  const phase = useGraph((s) => s.phase);
  return (
    <Glass className="w-[300px]">
      <Handle type="source" position={Position.Bottom} className={handle} />
      <div className="flex items-center gap-3">
        <Calendar className="size-4 shrink-0 opacity-60" />
        <div className="min-w-0 flex-1">
          <div className="text-[11px] text-[#1c1915]/50">Aujourd’hui · 10:00–10:30</div>
          <div className="truncate font-medium">Demo · Northwind</div>
        </div>
        <button
          type="button"
          onClick={join}
          disabled={phase !== 'call'}
          className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-[12px] disabled:opacity-40"
        >
          Join
        </button>
      </div>
    </Glass>
  );
}

export function CallNode() {
  const lines = useGraph((s) => s.lines);
  const phase = useGraph((s) => s.phase);
  return (
    <Glass className="w-[320px]">
      <Handle type="target" position={Position.Top} className={handle} />
      <Handle id="right" type="source" position={Position.Right} className={handle} />
      <Handle id="down" type="source" position={Position.Bottom} className={handle} />
      <div className="flex items-center justify-between text-[11px]">
        <span className="flex items-center gap-1 rounded-full bg-white/70 px-2 py-0.5">
          <span className="size-1.5 rounded-full bg-rose-500" />
          REC 12:04
        </span>
        <span className="text-[#1c1915]/50">Dana · Jacob</span>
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
      {phase !== 'call' && (
        <div className="mt-2 text-[11px] text-[#1c1915]/55">
          L’agent lit l’appel, la société et la tâche.
        </div>
      )}
    </Glass>
  );
}

export function CompanyNode() {
  const seats = useGraph((s) => s.seats);
  const stage = useGraph((s) => s.stage);
  const open = seats !== null;
  return (
    <Glass dim={!open} className="w-[280px]">
      <Handle type="target" position={Position.Left} className={handle} />
      <div className="font-medium">Northwind</div>
      <div className="text-[11px] text-[#1c1915]/45">Société</div>
      {open ? (
        <dl className="mt-3 space-y-1.5 text-[12px]">
          <Row k="Étape">
            <span className="rounded-full bg-emerald-700/10 px-2 py-0.5 text-[11px] text-emerald-800">
              {stage}
            </span>
          </Row>
          <Row k="Sièges">{seats}</Row>
          <Row k="Contact">Dana Whitfield</Row>
          <Row k="Dernier">Appel · maintenant</Row>
        </dl>
      ) : (
        <p className="mt-3 text-[12px] text-[#1c1915]/45">En attente de l’appel.</p>
      )}
    </Glass>
  );
}

export function TaskNode() {
  const tasks = useGraph((s) => s.tasks);
  return (
    <Glass dim={tasks.length === 0} className="w-[280px]">
      <Handle type="target" position={Position.Top} className={handle} />
      <Handle type="source" position={Position.Bottom} className={handle} />
      {tasks.length === 0 ? (
        <p className="text-[12px] text-[#1c1915]/45">Aucune tâche.</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li key={task.title}>
              <div className="font-medium leading-tight">{task.title}</div>
              <div className="text-[11px] text-[#1c1915]/45">{task.meta}</div>
            </li>
          ))}
        </ul>
      )}
    </Glass>
  );
}

export function MailNode() {
  const mail = useGraph((s) => s.mail);
  const sent = useGraph((s) => s.sent);
  const compose = useGraph((s) => s.compose);
  const send = useGraph((s) => s.send);
  const phase = useGraph((s) => s.phase);
  return (
    <Glass dim={!mail} className="w-[320px]">
      <Handle type="target" position={Position.Top} className={handle} />
      <Handle type="source" position={Position.Right} className={handle} />
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-[#1c1915]/55">Mail</span>
        <span className="rounded-full bg-[#c4552a]/10 px-2 py-0.5 text-[11px] text-[#9a3e1c]">
          {sent ? 'Envoyé' : mail ? 'Brouillon' : 'Vide'}
        </span>
      </div>
      {mail ? (
        <>
          <div className="mt-2 font-medium">{mail.subject}</div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-[#1c1915]/80">{mail.body}</p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-lg bg-white/70 px-2 py-1 text-[11px]">
              <Paperclip className="size-3" />
              {referencedDocs[0] ?? 'pièce'}
            </span>
            <button
              type="button"
              onClick={send}
              disabled={sent}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1c1915] px-3 py-1.5 text-[12px] text-white disabled:opacity-50"
            >
              <Send className="size-3" />
              {sent ? 'Envoyé' : 'Send'}
            </button>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={compose}
          disabled={phase === 'call'}
          className="mt-3 rounded-full border border-[#1c1915]/15 px-3 py-1 text-[12px] disabled:opacity-40"
        >
          Rédiger depuis l’appel
        </button>
      )}
    </Glass>
  );
}

export function ChannelNode() {
  const notes = useGraph((s) => s.notes);
  return (
    <Glass dim={notes.length === 0} className="w-[260px]">
      <Handle type="target" position={Position.Left} className={handle} />
      <div className="font-medium"># deals</div>
      {notes.length === 0 ? (
        <p className="mt-2 text-[12px] text-[#1c1915]/45">Le canal suit l’envoi.</p>
      ) : (
        notes.map((note) => (
          <p key={note.author} className="mt-2 leading-snug">
            <span className="font-medium">{note.author}</span>
            <span className="text-[#1c1915]/75"> · {note.text}</span>
          </p>
        ))
      )}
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
