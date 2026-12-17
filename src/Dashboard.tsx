import { useEffect, useMemo, useRef } from 'react';
import { ReactFlow, ReactFlowProvider, useReactFlow, type NodeTypes } from '@xyflow/react';
import { titleOf } from './catalog';
import { MentionEdge } from './MentionEdge';
import { focusBack, placeNode, setFocus, useMacro } from './macro/memory';
import { boot } from './macro/scene';
import { mentionEdges } from './relations';
import { viewNodes } from './view';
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

function Fit({ signature }: { signature: string }) {
  const { fitView } = useReactFlow();
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      void fitView({ padding: 0.14, duration: 220 });
    });
    return () => cancelAnimationFrame(frame);
  }, [signature, fitView]);
  return null;
}

function Board() {
  const macro = useMacro();
  const nodes = useMemo(
    () => viewNodes(macro.focus, macro.mentions, macro.layouts[macro.focus]),
    [macro.focus, macro.mentions, macro.layouts],
  );
  const dragged = useRef(false);
  const edges = useMemo(
    () =>
      mentionEdges(macro.mentions).filter(
        (edge) => edge.source === macro.focus || edge.target === macro.focus,
      ),
    [macro.focus, macro.mentions],
  );

  return (
    <div className="relative flex h-full overflow-hidden bg-[#f4f0e8] font-[Arimo,sans-serif] text-[#1c1915] [color-scheme:light]">
      <aside className="relative z-10 flex w-[240px] shrink-0 flex-col px-8 pt-16">
        <div className="flex items-center gap-2">
          <svg width="18" height="14" viewBox="0 0 22 16" aria-hidden>
            <rect x="0" y="4" width="3.2" height="12" rx="1" fill="#1c1915" />
            <rect x="6.2" y="0" width="3.2" height="16" rx="1" fill="#1c1915" />
            <rect x="12.4" y="6" width="3.2" height="10" rx="1" fill="#1c1915" />
            <rect x="18.6" y="2" width="3.2" height="14" rx="1" fill="#1c1915" />
          </svg>
          <span className="text-[12px] font-semibold tracking-[0.22em]">ISOMORPH</span>
        </div>
        <h1 className="mt-8 font-[Tinos,Georgia,serif] text-[40px] leading-[0.96] tracking-[-0.03em]">
          {titleOf(macro.focus)}
        </h1>
        <p className="mt-6 text-[13px] leading-relaxed text-[#1c1915]/70">
          Cette vue · {nodes.length} nœuds · {edges.length} liens
        </p>
        <p className="mt-3 text-[12px] leading-relaxed text-[#1c1915]/45">
          Clique une carte pour ouvrir sa vue. Glisse-la pour remodeler cette vue seulement.
        </p>
        {macro.trail.length > 0 && (
          <button
            type="button"
            onClick={focusBack}
            className="mt-5 w-fit rounded-full border border-[#1c1915]/15 px-3 py-1 text-[12px]"
          >
            Retour
          </button>
        )}
        <ul className="mt-6 space-y-1 overflow-auto pb-8">
          {nodes.map((node) => (
            <li key={node.id}>
              <button
                type="button"
                onClick={() => setFocus(node.id)}
                className={
                  node.id === macro.focus
                    ? 'text-left text-[13px] font-medium'
                    : 'text-left text-[13px] text-[#1c1915]/55'
                }
              >
                {titleOf(node.id)}
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <div className="relative min-w-0 flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          minZoom={0.4}
          maxZoom={1.5}
          nodesConnectable={false}
          elementsSelectable={false}
          onNodeClick={(_, node) => {
            if (dragged.current) {
              dragged.current = false;
              return;
            }
            setFocus(node.id);
          }}
          onNodeDragStart={() => {
            dragged.current = true;
          }}
          onNodeDragStop={(_, node) => placeNode(macro.focus, node.id, node.position)}
        >
          <Fit signature={`${macro.focus}:${nodes.map((node) => node.id).join()}`} />
        </ReactFlow>
      </div>
    </div>
  );
}

export function Dashboard() {
  useEffect(() => {
    void boot();
  }, []);
  return (
    <ReactFlowProvider>
      <Board />
    </ReactFlowProvider>
  );
}
