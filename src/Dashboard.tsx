import { Background, ReactFlow, type Edge, type Node, type NodeTypes } from '@xyflow/react';
import { atPhase, headlines, useGraph, type Phase } from './graph';
import {
  AgentNode,
  CalendarNode,
  CallNode,
  ChannelNode,
  CompanyNode,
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
  channel: ChannelNode,
} satisfies NodeTypes;

const scene: Node[] = [
  { id: 'calendar', type: 'calendar', position: { x: 48, y: 8 }, data: {} },
  { id: 'call', type: 'call', position: { x: 16, y: 112 }, data: {} },
  { id: 'company', type: 'company', position: { x: 460, y: 128 }, data: {} },
  { id: 'task', type: 'task', position: { x: 460, y: 340 }, data: {} },
  { id: 'schedule', type: 'schedule', position: { x: 460, y: 500 }, data: {} },
  { id: 'agent', type: 'agent', position: { x: 16, y: 448 }, data: {} },
  { id: 'mail', type: 'mail', position: { x: 8, y: 575 }, data: {} },
  { id: 'channel', type: 'channel', position: { x: 420, y: 590 }, data: {} },
];

const label = {
  labelStyle: { fill: '#8d877c', fontSize: 11, fontWeight: 500 },
  labelBgStyle: { fill: '#f4f0e8', fillOpacity: 1 },
  labelBgPadding: [6, 3] as [number, number],
  labelBgBorderRadius: 6,
};

function link(
  id: string,
  source: string,
  target: string,
  text: string,
  on: boolean,
  sourceHandle?: string,
): Edge {
  return {
    id,
    source,
    target,
    sourceHandle,
    type: 'smoothstep',
    label: text,
    ...label,
    style: { stroke: '#1c1915', strokeOpacity: on ? 0.28 : 0, strokeWidth: 1.15 },
    labelStyle: { ...label.labelStyle, opacity: on ? 1 : 0 },
  };
}

function edgesFor(phase: Phase): Edge[] {
  const live = atPhase(phase, 'live');
  const draft = atPhase(phase, 'draft');
  const sent = atPhase(phase, 'sent');
  return [
    link('cal-call', 'calendar', 'call', 'Calls', true),
    link('call-co', 'call', 'company', 'CRM', live, 'crm'),
    link('co-task', 'company', 'task', 'Tasks', live),
    link('task-sch', 'task', 'schedule', 'Scheduling', live),
    link('call-agent', 'call', 'agent', 'Agents', live, 'down'),
    link('agent-mail', 'agent', 'mail', 'Email', draft),
    link('mail-ch', 'mail', 'channel', 'Chat', sent),
  ];
}

export function Dashboard() {
  const phase = useGraph((s) => s.phase);
  return (
    <div className="relative flex h-full overflow-hidden bg-[#f4f0e8] font-[Arimo,sans-serif] text-[#1c1915] [color-scheme:light]">
      <aside className="relative z-10 w-[250px] shrink-0 px-8 pt-16">
        <div className="flex items-center gap-2">
          <svg width="18" height="14" viewBox="0 0 22 16" aria-hidden>
            <rect x="0" y="4" width="3.2" height="12" rx="1" fill="#1c1915" />
            <rect x="6.2" y="0" width="3.2" height="16" rx="1" fill="#1c1915" />
            <rect x="12.4" y="6" width="3.2" height="10" rx="1" fill="#1c1915" />
            <rect x="18.6" y="2" width="3.2" height="14" rx="1" fill="#1c1915" />
          </svg>
          <span className="text-[12px] font-semibold tracking-[0.22em]">ISOMORPH</span>
        </div>
        <h1 className="mt-8 whitespace-pre-line font-[Tinos,Georgia,serif] text-[42px] leading-[0.96] tracking-[-0.03em]">
          {headlines[phase]}
        </h1>
      </aside>
      <div className="relative min-w-0 flex-1">
        <ReactFlow
          nodes={scene}
          edges={edgesFor(phase)}
          nodeTypes={nodeTypes}
          defaultViewport={{ x: 12, y: 28, zoom: 0.96 }}
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          preventScrolling={false}
        >
          <Background color="transparent" gap={40} />
        </ReactFlow>
      </div>
    </div>
  );
}
