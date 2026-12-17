import { useEffect, useMemo, useState } from 'react';
import {
  Background,
  ReactFlow,
  useNodesState,
  type Edge,
  type Node,
  type NodeTypes,
} from '@xyflow/react';
import { BlockRegistry } from './macro/block-registry';
import { listMentions, subscribeMentions, type StoredMention } from './macro/memory';
import { seedMentions } from './macro/seed';
import { EntityNode } from './nodes';

const nodeTypes = { entity: EntityNode } satisfies NodeTypes;

function nodeId(type: string, id: string) {
  return `${type}:${id}`;
}

function nodesFrom(mentions: readonly StoredMention[]): Node[] {
  const seen = new Map<string, { type: string; id: string }>();
  for (const mention of mentions) {
    seen.set(nodeId(mention.source_entity_type, mention.source_entity_id), {
      type: mention.source_entity_type,
      id: mention.source_entity_id,
    });
    seen.set(nodeId(mention.entity_type, mention.entity_id), {
      type: mention.entity_type,
      id: mention.entity_id,
    });
  }
  return [...seen.entries()].map(([id, data], index) => ({
    id,
    type: 'entity',
    position: { x: (index % 4) * 280, y: Math.floor(index / 4) * 150 },
    data,
  }));
}

function edgesFrom(mentions: readonly StoredMention[]): Edge[] {
  return mentions.map((mention) => ({
    id: mention.id,
    source: nodeId(mention.source_entity_type, mention.source_entity_id),
    target: nodeId(mention.entity_type, mention.entity_id),
    type: 'smoothstep',
    style: { stroke: '#1c1915', strokeOpacity: 0.45, strokeWidth: 1.25 },
  }));
}

export function Dashboard() {
  const [mentions, setMentions] = useState<readonly StoredMention[]>(listMentions());
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const edges = useMemo(() => edgesFrom(mentions), [mentions]);

  useEffect(() => {
    void seedMentions();
    return subscribeMentions(() => setMentions([...listMentions()]));
  }, []);

  useEffect(() => {
    const next = nodesFrom(mentions);
    setNodes((current) =>
      next.map((node) => {
        const previous = current.find((item) => item.id === node.id);
        return previous ? { ...node, position: previous.position } : node;
      }),
    );
  }, [mentions, setNodes]);

  return (
    <div className="flex h-full bg-[#e7dfd2] font-[Arimo,sans-serif] text-[#1c1915] [color-scheme:light]">
      <div className="pointer-events-none absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-[#f0b089]/75 blur-3xl" />
      <div className="pointer-events-none absolute top-[-60px] right-[-80px] h-[460px] w-[460px] rounded-full bg-[#9eb8c9]/70 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-80px] left-[28%] h-[360px] w-[360px] rounded-full bg-[#e7c9a4]/80 blur-3xl" />

      <aside className="relative z-10 flex w-[260px] shrink-0 flex-col px-8 pt-12">
        <div className="text-[13px] font-semibold tracking-[0.22em]">ISOMORPH</div>
        <h1 className="mt-6 font-[Tinos,Georgia,serif] text-[40px] leading-[0.96] tracking-[-0.03em]">
          Graphe des blocs
        </h1>
        <p className="mt-4 text-[13px] leading-relaxed text-[#1c1915]/60">
          Chaque trait est une mention créée par la fonction copiée. Le registre liste les blocs.
        </p>
        <ul className="mt-6 flex flex-wrap gap-1.5">
          {BlockRegistry.map((name) => (
            <li
              key={name}
              className="rounded-full border border-white/50 bg-white/30 px-2 py-0.5 text-[11px]"
            >
              {name}
            </li>
          ))}
        </ul>
      </aside>

      <div className="relative min-w-0 flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.4}
          maxZoom={1.4}
          nodesConnectable={false}
        >
          <Background color="#1c1915" gap={28} size={1} />
        </ReactFlow>
      </div>
    </div>
  );
}
