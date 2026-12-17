import { useCallback, useEffect, useMemo, useRef } from 'react';
import { ReactFlow, ReactFlowProvider, useReactFlow, type NodeTypes } from '@xyflow/react';
import { specOf, titleOf } from './catalog';
import { MentionEdge } from './MentionEdge';
import { goBack, placeNode, selectItem, setPage, signOut, snapshot, useMacro } from './macro/memory';
import { boot } from './macro/scene';
import { pageOf, pages } from './pages';
import { mentionEdges } from './relations';
import { actionsOf, graphNodes } from './view';
import {
  AgentNode,
  CalendarNode,
  CallNode,
  ChannelNode,
  CompanyNode,
  DocNode,
  EntityNode,
  MailNode,
  SignInNode,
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
  signin: SignInNode,
} satisfies NodeTypes;

const edgeTypes = { mention: MentionEdge };
const noEdges: never[] = [];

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
  const page = pageOf(macro.page);
  const dragged = useRef(false);
  const nodes = useMemo(() => {
    if (!macro.selected) return [];
    return graphNodes(
      actionsOf(macro.selected, macro.mentions),
      macro.selected,
      macro.layouts[macro.selected],
    );
  }, [macro.selected, macro.mentions, macro.layouts]);
  const onNodeClick = useCallback((_: unknown, node: { id: string }) => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    selectItem(node.id);
  }, []);
  const onNodeDragStart = useCallback(() => {
    dragged.current = true;
  }, []);
  const onNodeDragStop = useCallback((_: unknown, node: { id: string; position: { x: number; y: number } }) => {
    if (snapshot.selected) placeNode(snapshot.selected, node.id, node.position);
  }, []);
  const edges = useMemo(() => {
    if (!macro.selected) return [];
    const visible = new Set(actionsOf(macro.selected, macro.mentions));
    return mentionEdges(macro.mentions).filter(
      (edge) =>
        visible.has(edge.source) &&
        visible.has(edge.target) &&
        (edge.source === macro.selected || edge.target === macro.selected),
    );
  }, [macro.selected, macro.mentions]);

  return (
    <div className="flex h-full bg-[#f4f0e8] font-[Arimo,sans-serif] text-[#1c1915] [color-scheme:light]">
      <aside className="flex w-[220px] shrink-0 flex-col border-r border-[#e4dfd6] px-4 pt-6">
        <button type="button" onClick={signOut} className="w-fit text-[12px] text-[#1c1915]/45">
          Sortir
        </button>
        <nav className="mt-5 flex flex-col gap-0.5" aria-label="Pages">
          {pages.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPage(item.id)}
              className={
                item.id === macro.page
                  ? 'rounded-full bg-[#1c1915] px-3 py-1.5 text-left text-[13px] text-[#f4f0e8]'
                  : 'rounded-full px-3 py-1.5 text-left text-[13px] text-[#1c1915]/55'
              }
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>
      <div className="relative h-full min-w-0 flex-1">
        {macro.selected ? (
          <>
            <button
              type="button"
              onClick={goBack}
              className="absolute top-4 left-5 z-10 rounded-full border border-[#1c1915]/15 bg-[#f4f0e8] px-3 py-1 text-[12px]"
            >
              Retour
            </button>
            <ReactFlow
              className="h-full"
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              edgeTypes={edgeTypes}
              minZoom={0.25}
              maxZoom={1.5}
              nodesConnectable={false}
              elementsSelectable={false}
              onNodeClick={onNodeClick}
              onNodeDragStart={onNodeDragStart}
              onNodeDragStop={onNodeDragStop}
            >
              <Fit signature={`${macro.selected}:${macro.mentions.length}`} />
            </ReactFlow>
          </>
        ) : (
          <div className="h-full overflow-auto px-10 pt-10">
            <h1 className="font-[Tinos,Georgia,serif] text-[40px] leading-none tracking-[-0.03em]">
              {page.label}
            </h1>
            <ul className="mt-8 border-t border-[#e4dfd6]">
              {page.ids.map((id) => {
                const spec = specOf(id);
                return (
                  <li key={id} className="border-b border-[#e4dfd6]">
                    <button
                      type="button"
                      onClick={() => selectItem(id)}
                      className="flex w-full items-baseline gap-6 py-3 text-left hover:bg-white/50"
                    >
                      <span className="w-28 shrink-0 text-[10px] tracking-[0.12em] text-[#1c1915]/40">
                        {spec?.data.kicker ?? spec?.type}
                      </span>
                      <span className="text-[15px]">{titleOf(id)}</span>
                      {spec?.data.meta ? (
                        <span className="text-[13px] text-[#1c1915]/45">{spec.data.meta}</span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function AuthBoard() {
  const saved = useMacro().layouts.auth;
  const onNodeDragStop = useCallback((_: unknown, node: { id: string; position: { x: number; y: number } }) => {
    placeNode('auth', node.id, node.position);
  }, []);
  const nodes = useMemo(
    () => [
      {
        id: 'admin',
        type: 'signin',
        position: saved?.admin ?? { x: 0, y: 0 },
        data: {},
        draggable: true,
      },
    ],
    [saved],
  );

  return (
    <div className="h-full bg-[#f4f0e8] [color-scheme:light]">
      <ReactFlow
        nodes={nodes}
        edges={noEdges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        minZoom={0.4}
        maxZoom={1.5}
        nodesConnectable={false}
        elementsSelectable={false}
        onNodeDragStop={onNodeDragStop}
      >
        <Fit signature="auth" />
      </ReactFlow>
    </div>
  );
}

export function Dashboard() {
  const macro = useMacro();
  useEffect(() => {
    if (!macro.sessionUserId) return;
    void boot();
  }, [macro.sessionUserId]);
  return <ReactFlowProvider>{macro.sessionUserId ? <Board /> : <AuthBoard />}</ReactFlowProvider>;
}
