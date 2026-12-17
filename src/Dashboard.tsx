import { useMemo } from 'react';
import {
  Background,
  ReactFlow,
  useNodesState,
  type Edge,
  type Node,
  type NodeTypes,
} from '@xyflow/react';
import { CalendarNode, CallNode, ChannelNode, CompanyNode, MailNode, TasksNode } from './nodes';
import { atLeast, headlines, stages, type Stage, useBoard } from './store';

const nodeTypes = {
  calendar: CalendarNode,
  call: CallNode,
  company: CompanyNode,
  tasks: TasksNode,
  mail: MailNode,
  channel: ChannelNode,
} satisfies NodeTypes;

const initialNodes: Node[] = [
  { id: 'calendar', type: 'calendar', position: { x: 0, y: 0 }, data: {} },
  { id: 'call', type: 'call', position: { x: 0, y: 160 }, data: {} },
  { id: 'company', type: 'company', position: { x: 460, y: 0 }, data: {} },
  { id: 'tasks', type: 'tasks', position: { x: 460, y: 250 }, data: {} },
  { id: 'mail', type: 'mail', position: { x: 0, y: 520 }, data: {} },
  { id: 'channel', type: 'channel', position: { x: 480, y: 560 }, data: {} },
];

function edge(id: string, source: string, target: string, active: boolean, sourceHandle?: string): Edge {
  return {
    id,
    source,
    target,
    sourceHandle,
    type: 'smoothstep',
    style: { stroke: '#1c1915', strokeOpacity: active ? 0.4 : 0.12, strokeWidth: 1.25 },
  };
}

function edgesFor(stage: Stage): Edge[] {
  const context = atLeast(stage, 'context');
  const draft = atLeast(stage, 'draft');
  const sent = stage === 'sent';
  return [
    edge('cal-call', 'calendar', 'call', true),
    edge('call-company', 'call', 'company', context, 'right'),
    edge('company-tasks', 'company', 'tasks', context),
    edge('call-mail', 'call', 'mail', draft, 'down'),
    edge('mail-channel', 'mail', 'channel', sent),
  ];
}

const stepLabel: Record<Stage, string> = {
  call: 'Appel',
  context: 'Contexte',
  draft: 'Brouillon',
  sent: 'Envoyé',
};

export function Dashboard() {
  const stage = useBoard((s) => s.stage);
  const setStage = useBoard((s) => s.setStage);
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const edges = useMemo(() => edgesFor(stage), [stage]);

  return (
    <div className="flex h-full bg-[#e7dfd2] font-[Arimo,sans-serif] text-[#1c1915] [color-scheme:light]">
      <div className="pointer-events-none absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-[#f0b089]/75 blur-3xl" />
      <div className="pointer-events-none absolute top-[-60px] right-[-80px] h-[460px] w-[460px] rounded-full bg-[#9eb8c9]/70 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-80px] left-[28%] h-[360px] w-[360px] rounded-full bg-[#e7c9a4]/80 blur-3xl" />

      <aside className="relative z-10 flex w-[280px] shrink-0 flex-col px-10 pt-16">
        <div className="flex items-center gap-2.5">
          <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden>
            <rect x="0" y="4" width="3.2" height="12" rx="1" fill="#1c1915" />
            <rect x="6.2" y="0" width="3.2" height="16" rx="1" fill="#1c1915" />
            <rect x="12.4" y="6" width="3.2" height="10" rx="1" fill="#1c1915" />
            <rect x="18.6" y="2" width="3.2" height="14" rx="1" fill="#1c1915" />
          </svg>
          <span className="text-[13px] font-semibold tracking-[0.22em]">ISOMORPH</span>
        </div>
        <h1 className="mt-8 whitespace-pre-line font-[Tinos,Georgia,serif] text-[44px] leading-[0.96] tracking-[-0.03em]">
          {headlines[stage]}
        </h1>
        <div className="mt-8 flex flex-col items-start gap-1">
          {stages.map((item) => (
            <button
              key={item}
              type="button"
              data-stage={item}
              onClick={() => setStage(item)}
              className={
                stage === item
                  ? 'rounded-full bg-[#1c1915] px-3.5 py-1.5 text-[12px] text-white'
                  : 'rounded-full px-3.5 py-1.5 text-[12px] text-[#1c1915]/70 hover:bg-white/40'
              }
            >
              {stepLabel[item]}
            </button>
          ))}
        </div>
      </aside>

      <div className="relative min-w-0 flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.18 }}
          minZoom={0.45}
          maxZoom={1.4}
          proOptions={{ hideAttribution: false }}
          nodesConnectable={false}
        >
          <Background color="#1c1915" gap={28} size={1} />
        </ReactFlow>
      </div>
    </div>
  );
}
