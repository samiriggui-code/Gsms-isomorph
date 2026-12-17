import { type ReactNode } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Calendar, Paperclip, Send } from 'lucide-react';
import { cn } from './cn';
import { atLeast, useBoard, visibleTranscript } from './store';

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
        'w-[300px] rounded-[22px] border border-white/45 bg-white/25 p-3.5 text-[13px] text-[#1c1915] shadow-[0_24px_50px_-28px_rgba(70,48,20,0.4),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-2xl transition duration-500',
        dim && 'opacity-45',
        className,
      )}
    >
      {children}
    </div>
  );
}

const handle = '!size-2 !border-0 !bg-[#1c1915]/50';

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

export function CalendarNode() {
  const setStage = useBoard((s) => s.setStage);
  return (
    <Glass>
      <Handle type="source" position={Position.Bottom} className={handle} />
      <div className="flex items-center gap-3">
        <Calendar className="size-4 shrink-0 opacity-60" />
        <div className="min-w-0 flex-1">
          <div className="text-[11px] text-[#1c1915]/50">Today · 10:00–10:30</div>
          <div className="truncate font-medium">Demo · Northwind</div>
        </div>
        <button
          type="button"
          onClick={() => setStage('context')}
          className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-[12px]"
        >
          Join
        </button>
      </div>
    </Glass>
  );
}

export function CallNode() {
  const stage = useBoard((s) => s.stage);
  const lines = visibleTranscript(stage);
  return (
    <Glass>
      <Handle type="target" position={Position.Top} className={handle} />
      <Handle id="right" type="source" position={Position.Right} className={handle} />
      <Handle id="down" type="source" position={Position.Bottom} className={handle} />
      <div className="relative h-[104px] overflow-hidden rounded-xl">
        <Portrait />
        <div className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-white/75 px-2 py-0.5 text-[10px] backdrop-blur">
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
    </Glass>
  );
}

export function CompanyNode() {
  const stage = useBoard((s) => s.stage);
  const on = atLeast(stage, 'context');
  return (
    <Glass dim={!on}>
      <Handle type="target" position={Position.Left} className={handle} />
      <Handle type="source" position={Position.Bottom} className={handle} />
      <div className="flex items-center gap-2">
        <span className="grid size-6 place-items-center rounded-md bg-[#1c1915] text-[11px] font-semibold text-white">
          N
        </span>
        <div>
          <div className="font-medium leading-none">Northwind</div>
          <div className="text-[11px] text-[#1c1915]/45">Société</div>
        </div>
      </div>
      {on ? (
        <dl className="mt-3 space-y-1.5 text-[12px]">
          <Row k="Étape">
            <span className="rounded-full bg-emerald-700/10 px-2 py-0.5 text-[11px] text-emerald-800">
              Rollout
            </span>
          </Row>
          <Row k="Sièges">6</Row>
          <Row k="Contact">Dana Whitfield</Row>
          <Row k="Dernier">Appel · maintenant</Row>
        </dl>
      ) : (
        <p className="mt-3 text-[12px] text-[#1c1915]/45">En attente de l’appel.</p>
      )}
    </Glass>
  );
}

export function TasksNode() {
  const stage = useBoard((s) => s.stage);
  const on = atLeast(stage, 'context');
  return (
    <Glass dim={!on}>
      <Handle type="target" position={Position.Top} className={handle} />
      {on ? (
        <div className="space-y-2">
          <Task title="Envoyer le tarif à Dana" meta="Jacob · aujourd’hui · depuis l’appel" />
          <Task title="Onboarding · Northwind" meta="Jeu · 10:00–11:00 · 6 sièges" />
        </div>
      ) : (
        <p className="text-[12px] text-[#1c1915]/45">Aucune tâche tant que l’appel n’a pas eu lieu.</p>
      )}
    </Glass>
  );
}

export function MailNode() {
  const stage = useBoard((s) => s.stage);
  const setStage = useBoard((s) => s.setStage);
  const on = atLeast(stage, 'draft');
  const sent = stage === 'sent';
  return (
    <Glass dim={!on} className="w-[340px]">
      <Handle type="target" position={Position.Top} className={handle} />
      <Handle type="source" position={Position.Right} className={handle} />
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-[#1c1915]/55">Mail</span>
        <span className="rounded-full bg-[#c4552a]/10 px-2 py-0.5 text-[11px] text-[#9a3e1c]">
          {sent ? 'Envoyé' : on ? 'Brouillon' : 'Vide'}
        </span>
      </div>
      {on ? (
        <>
          <div className="mt-2 text-[13px] font-medium">Pricing for your team of six</div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-[#1c1915]/80">
            Hi Dana, pricing for six seats is ready. Onboarding stays Thursday at 10.
          </p>
          <div className="mt-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/70 px-2 py-1 text-[11px]">
              <Paperclip className="size-3" />
              Northwind pricing.pdf
            </span>
            <button
              type="button"
              onClick={() => setStage('sent')}
              disabled={sent}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1c1915] px-3 py-1.5 text-[12px] text-white disabled:opacity-60"
            >
              <Send className="size-3" />
              {sent ? 'Envoyé' : 'Send'}
            </button>
          </div>
        </>
      ) : (
        <p className="mt-3 text-[12px] text-[#1c1915]/45">Le brouillon arrive après l’appel.</p>
      )}
    </Glass>
  );
}

export function ChannelNode() {
  const sent = useBoard((s) => s.stage) === 'sent';
  return (
    <Glass dim={!sent}>
      <Handle type="target" position={Position.Left} className={handle} />
      <div className="text-[12px] font-medium"># deals</div>
      {sent ? (
        <>
          <p className="mt-2 leading-snug">
            <span className="font-medium">Isomorph</span>
            <span className="text-[#1c1915]/75"> · Northwind passe à 6 sièges. Le tarif est parti.</span>
          </p>
          <p className="mt-2 leading-snug">
            <span className="font-medium">Julia</span>
            <span className="text-[#1c1915]/75"> · Je lance le rollout.</span>
          </p>
        </>
      ) : (
        <p className="mt-2 text-[12px] text-[#1c1915]/45">Le canal se met à jour à l’envoi.</p>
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
