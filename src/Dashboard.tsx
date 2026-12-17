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
  MailNode,
  ScheduleNode,
  TaskNode,
} from './nodes';

const nodeTypes = {
  calendar: CalendarNode,
  call: CallNode,
  company: CompanyNode,
  task: TaskNode,
  schedule: ScheduleNode,
  agent: AgentNode,
  mail: MailNode,
  doc: DocNode,
  channel: ChannelNode,
} satisfies NodeTypes;

const edgeTypes = { mention: MentionEdge };

const scene: Node[] = [
  { id: 'demo-northwind', type: 'calendar', position: { x: 46, y: 0 }, data: {} },
  { id: 'demo-call', type: 'call', position: { x: 16, y: 96 }, data: {} },
  { id: 'northwind', type: 'company', position: { x: 470, y: 168 }, data: {} },
  { id: 'send-pricing', type: 'task', position: { x: 470, y: 390 }, data: {} },
  { id: 'onboarding', type: 'schedule', position: { x: 470, y: 456 }, data: {} },
  { id: 'claude', type: 'agent', position: { x: 16, y: 392 }, data: {} },
  { id: 'pricing-mail', type: 'mail', position: { x: 8, y: 520 }, data: {} },
  { id: 'deals', type: 'channel', position: { x: 440, y: 620 }, data: {} },
  { id: 'pricing-doc', type: 'doc', position: { x: 440, y: 800 }, data: {} },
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
      </aside>
      <div className="relative min-w-0 flex-1">
        <ReactFlow
          nodes={scene}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          defaultViewport={{ x: 8, y: 18, zoom: 0.84 }}
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          preventScrolling={false}
        />
      </div>
    </div>
  );
}
