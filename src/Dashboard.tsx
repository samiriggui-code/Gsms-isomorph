import { useEffect, useMemo } from 'react';
import { ReactFlow, type Node, type NodeTypes } from '@xyflow/react';
import { MentionEdge } from './MentionEdge';
import { useMacro } from './macro/memory';
import { boot } from './macro/scene';
import { mentionEdges } from './relations';
import {
  AgentNode,
  CalendarNode,
  CallNode,
  ChannelNode,
  CompanyNode,
  DocNode,
  EntityNode,
  MailNode,
  TaskNode,
} from './nodes';

const nodeTypes = {
  calendar: CalendarNode,
  call: CallNode,
  company: CompanyNode,
  task: TaskNode,
  agent: AgentNode,
  mail: MailNode,
  doc: DocNode,
  channel: ChannelNode,
  entity: EntityNode,
} satisfies NodeTypes;

const edgeTypes = { mention: MentionEdge };

const card = (id: string, kicker: string, title: string, meta: string, x: number, y: number): Node => ({
  id,
  type: 'entity',
  position: { x, y },
  data: { kicker, title, meta },
});

const scene: Node[] = [
  card('dana', 'USER', 'Dana Whitfield', 'Contact owner', 0, 0),
  card('sales', 'TEAM', 'Sales', 'Northwind account', 300, 0),
  card('northwind-project', 'PROJECT', 'Northwind rollout', '6 seats', 600, 0),
  card('pricing-db', 'DATABASE', 'Pricing', 'Seats table', 920, 0),
  card('pricing-pr', 'PULL REQUEST', 'pricing-sheet', 'github.com', 1240, 0),
  { id: 'demo-northwind', type: 'calendar', position: { x: 30, y: 120 }, data: {} },
  { id: 'send-pricing', type: 'task', position: { x: 600, y: 150 }, data: {} },
  card('intake', 'FORM', 'Seat count', 'Answers the row', 920, 160),
  card('seats-row', 'ROW', '6 seats', 'Dana’s team', 1240, 160),
  { id: 'demo-call', type: 'call', position: { x: 0, y: 250 }, data: {} },
  { id: 'northwind', type: 'company', position: { x: 520, y: 340 }, data: {} },
  card('dana-contact', 'CONTACT', 'Dana Whitfield', 'northwind.co', 900, 360),
  card('thursday', 'ROUTINE', 'Thursday 10:00', 'Onboarding', 1240, 360),
  { id: 'claude', type: 'agent', position: { x: 0, y: 560 }, data: {} },
  card('northwind-pipeline', 'PIPELINE', 'Rollout', 'Stage from the call', 900, 520),
  { id: 'pricing-mail', type: 'mail', position: { x: 0, y: 730 }, data: {} },
  card('dana-chat', 'CHAT', 'Dana', 'Direct message', 480, 760),
  { id: 'deals', type: 'channel', position: { x: 780, y: 740 }, data: {} },
  card('rollout-msg', 'MESSAGE', '6 seats', 'Posted in #deals', 1160, 760),
  { id: 'pricing-doc', type: 'doc', position: { x: 480, y: 940 }, data: {} },
];

const headlines = {
  call: 'It starts\nwith a call.',
  live: 'Everything\nupdates itself.',
  draft: 'You stay\nin control.',
  sent: 'Sent. Everything\nstays in sync.',
} as const;

function phaseOf(ids: Set<string>) {
  if (ids.has('pricing-mail>deals')) return 'sent' as const;
  if (ids.has('claude>pricing-mail')) return 'draft' as const;
  if (ids.has('demo-call>northwind')) return 'live' as const;
  return 'call' as const;
}

export function Dashboard() {
  const macro = useMacro();
  useEffect(() => {
    void boot();
  }, []);
  const edges = useMemo(() => mentionEdges(macro.mentions), [macro.mentions]);
  const phase = phaseOf(
    new Set(macro.mentions.map((mention) => `${mention.source_entity_id}>${mention.entity_id}`)),
  );

  return (
    <div className="relative flex h-full overflow-hidden bg-[#f4f0e8] font-[Arimo,sans-serif] text-[#1c1915] [color-scheme:light]">
      <aside className="relative z-10 w-[240px] shrink-0 px-8 pt-16">
        <div className="flex items-center gap-2">
          <svg width="18" height="14" viewBox="0 0 22 16" aria-hidden>
            <rect x="0" y="4" width="3.2" height="12" rx="1" fill="#1c1915" />
            <rect x="6.2" y="0" width="3.2" height="16" rx="1" fill="#1c1915" />
            <rect x="12.4" y="6" width="3.2" height="10" rx="1" fill="#1c1915" />
            <rect x="18.6" y="2" width="3.2" height="14" rx="1" fill="#1c1915" />
          </svg>
          <span className="text-[12px] font-semibold tracking-[0.22em]">ISOMORPH</span>
        </div>
        <h1 className="mt-8 whitespace-pre-line font-[Tinos,Georgia,serif] text-[40px] leading-[0.96] tracking-[-0.03em]">
          {headlines[phase]}
        </h1>
        <p className="mt-6 text-[13px] leading-relaxed text-[#1c1915]/70">
          {scene.length} entités sur le tableau.
          <br />
          {edges.length} liens dessinés.
        </p>
        <p className="mt-3 text-[12px] leading-relaxed text-[#1c1915]/45">
          Chaque paire de types peut être une mention : 380 liens. Les tracer tous couvrirait les
          cartes. Le circuit en garde un qui touche les 20.
        </p>
      </aside>
      <div className="relative min-w-0 flex-1">
        <ReactFlow
          nodes={scene}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={{ padding: 0.06 }}
          minZoom={0.35}
          maxZoom={1.4}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
        />
      </div>
    </div>
  );
}
