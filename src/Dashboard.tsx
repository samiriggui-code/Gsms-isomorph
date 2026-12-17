import { useEffect, useState } from 'react';
import { Background, ReactFlow, useNodesState, type Edge, type Node, type NodeTypes } from '@xyflow/react';
import { headlines, useGraph } from './graph';
import { listMentions, subscribeMentions, type StoredMention } from './macro/memory';
import { seedMentions } from './macro/seed';
import { CalendarNode, CallNode, ChannelNode, CompanyNode, MailNode, TaskNode } from './nodes';

const nodeTypes = {
  calendar: CalendarNode,
  call: CallNode,
  company: CompanyNode,
  task: TaskNode,
  mail: MailNode,
  channel: ChannelNode,
} satisfies NodeTypes;

const scene: Node[] = [
  { id: 'calendar_event:demo-northwind', type: 'calendar', position: { x: 0, y: 0 }, data: {} },
  { id: 'call:demo-call', type: 'call', position: { x: 0, y: 140 }, data: {} },
  { id: 'crm_company:northwind', type: 'company', position: { x: 460, y: 0 }, data: {} },
  { id: 'initiative:send-pricing', type: 'task', position: { x: 460, y: 250 }, data: {} },
  { id: 'email_thread:pricing-mail', type: 'mail', position: { x: 0, y: 460 }, data: {} },
  { id: 'channel:deals', type: 'channel', position: { x: 480, y: 520 }, data: {} },
];

function edgeEnds(mention: StoredMention) {
  return {
    source: `${mention.source_entity_type}:${mention.source_entity_id}`,
    target: `${mention.entity_type}:${mention.entity_id}`,
  };
}

const shown = new Set(scene.map((node) => node.id));

function edgesFrom(mentions: readonly StoredMention[]): Edge[] {
  return mentions.flatMap((mention) => {
    const ends = edgeEnds(mention);
    if (!shown.has(ends.source) || !shown.has(ends.target)) return [];
    const sourceHandle =
      ends.source.startsWith('call:') && ends.target.startsWith('crm_')
        ? 'right'
        : ends.source.startsWith('call:')
          ? 'down'
          : undefined;
    return [
      {
        id: mention.id,
        ...ends,
        sourceHandle,
        type: 'smoothstep' as const,
        style: { stroke: '#1c1915', strokeOpacity: 0.4, strokeWidth: 1.25 },
      },
    ];
  });
}

export function Dashboard() {
  const phase = useGraph((s) => s.phase);
  const [nodes, , onNodesChange] = useNodesState(scene);
  const [edges, setEdges] = useState<Edge[]>([]);

  useEffect(() => {
    void seedMentions();
    setEdges(edgesFrom(listMentions()));
    return subscribeMentions(() => setEdges(edgesFrom(listMentions())));
  }, []);

  return (
    <div className="relative flex h-full bg-[#e7dfd2] font-[Arimo,sans-serif] text-[#1c1915] [color-scheme:light]">
      <div className="pointer-events-none absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-[#f0b089]/75 blur-3xl" />
      <div className="pointer-events-none absolute top-[-60px] right-[-80px] h-[460px] w-[460px] rounded-full bg-[#9eb8c9]/70 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-80px] left-[28%] h-[360px] w-[360px] rounded-full bg-[#e7c9a4]/80 blur-3xl" />

      <aside className="relative z-10 w-[250px] shrink-0 px-8 pt-14">
        <div className="text-[13px] font-semibold tracking-[0.22em]">ISOMORPH</div>
        <h1 className="mt-6 whitespace-pre-line font-[Tinos,Georgia,serif] text-[40px] leading-[0.96] tracking-[-0.03em]">
          {headlines[phase]}
        </h1>
      </aside>

      <div className="relative min-w-0 flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.16 }}
          minZoom={0.45}
          maxZoom={1.4}
          nodesConnectable={false}
        >
          <Background color="#1c1915" gap={28} size={1} />
        </ReactFlow>
      </div>
    </div>
  );
}
