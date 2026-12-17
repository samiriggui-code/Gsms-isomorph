import { useEffect, useMemo, useRef } from 'react';
import { ReactFlow, ReactFlowProvider, useReactFlow, type Edge, type NodeTypes } from '@xyflow/react';
import { titleOf } from './catalog';
import { MentionEdge } from './MentionEdge';
import { focusBack, placeNode, setFocus, setPage, signOut, useMacro } from './macro/memory';
import { boot } from './macro/scene';
import { isPageId, pageOf, pages } from './pages';
import { mentionEdges } from './relations';
import { pageNodes, viewNodes } from './view';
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
  const viewKey = macro.focus ?? macro.page;
  const nodes = useMemo(() => {
    const saved = macro.layouts[viewKey];
    if (macro.focus) return viewNodes(macro.focus, macro.mentions, saved);
    return pageNodes(page.ids, saved);
  }, [macro.focus, macro.mentions, macro.layouts, viewKey, page.ids]);
  const dragged = useRef(false);
  const edges = useMemo(() => {
    const drawn = mentionEdges(macro.mentions);
    if (macro.focus) {
      return drawn.filter((edge) => edge.source === macro.focus || edge.target === macro.focus);
    }
    const visible = new Set(page.ids);
    return drawn.filter((edge) => visible.has(edge.source) && visible.has(edge.target));
  }, [macro.focus, macro.mentions, page.ids]);

  return (
    <div className="relative flex h-full overflow-hidden bg-[#f4f0e8] font-[Arimo,sans-serif] text-[#1c1915] [color-scheme:light]">
      <aside className="relative z-10 flex w-[260px] shrink-0 flex-col px-7 pt-12">
        <div className="flex items-center gap-2">
          <svg width="18" height="14" viewBox="0 0 22 16" aria-hidden>
            <rect x="0" y="4" width="3.2" height="12" rx="1" fill="#1c1915" />
            <rect x="6.2" y="0" width="3.2" height="16" rx="1" fill="#1c1915" />
            <rect x="12.4" y="6" width="3.2" height="10" rx="1" fill="#1c1915" />
            <rect x="18.6" y="2" width="3.2" height="14" rx="1" fill="#1c1915" />
          </svg>
          <span className="text-[12px] font-semibold tracking-[0.22em]">ISOMORPH</span>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="mt-4 w-fit text-[12px] text-[#1c1915]/45"
        >
          Sortir
        </button>
        <nav className="mt-6 flex flex-col gap-0.5" aria-label="Menus">
          {pages.map((item) => {
            const active = item.id === macro.page;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPage(item.id)}
                className={
                  active
                    ? 'rounded-full bg-[#1c1915] px-3 py-1.5 text-left text-[13px] text-[#f4f0e8]'
                    : 'rounded-full px-3 py-1.5 text-left text-[13px] text-[#1c1915]/55 hover:bg-[#1c1915]/5'
                }
              >
                {item.label}
              </button>
            );
          })}
        </nav>
        <h1 className="mt-8 font-[Tinos,Georgia,serif] text-[34px] leading-[0.96] tracking-[-0.03em]">
          {macro.focus ? titleOf(macro.focus) : page.label}
        </h1>
        <p className="mt-4 text-[13px] leading-relaxed text-[#1c1915]/70">
          {macro.focus ? `Ouvert depuis ${page.label}.` : page.blurb}
        </p>
        <p className="mt-2 text-[12px] leading-relaxed text-[#1c1915]/45">
          {nodes.length} nœuds · {edges.length} liens. Glisse une carte pour remodeler cet état seulement.
        </p>
        {macro.focus && (
          <button
            type="button"
            onClick={focusBack}
            className="mt-4 w-fit rounded-full border border-[#1c1915]/15 px-3 py-1 text-[12px]"
          >
            {isPageId(macro.trail.at(-1) ?? '') ? `Retour à ${page.label}` : 'Retour'}
          </button>
        )}
        <ul className="mt-5 space-y-1 overflow-auto pb-8">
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
          minZoom={0.25}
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
          onNodeDragStop={(_, node) => placeNode(viewKey, node.id, node.position)}
        >
          <Fit signature={`${viewKey}:${nodes.map((node) => node.id).join()}`} />
        </ReactFlow>
      </div>
    </div>
  );
}

const authEdges: Edge[] = [
  {
    id: 'auth-seed',
    source: 'admin',
    target: 'seed',
    sourceHandle: 'out',
    targetHandle: 'in',
    type: 'mention',
    label: 'Seed',
  },
];

function AuthBoard() {
  const macro = useMacro();
  const saved = macro.layouts.auth;
  const nodes = useMemo(
    () => [
      {
        id: 'admin',
        type: 'signin',
        position: saved?.admin ?? { x: 24, y: 48 },
        data: {},
        draggable: true,
      },
      {
        id: 'seed',
        type: 'entity',
        position: saved?.seed ?? { x: 440, y: 48 },
        data: {
          kicker: 'DATABASE',
          title: 'Démo Northwind',
          meta: macro.mentions.length
            ? `${macro.mentions.length} mentions · 8 menus`
            : 'Seed en cours',
        },
        draggable: true,
      },
    ],
    [saved, macro.mentions.length],
  );

  return (
    <div className="relative flex h-full overflow-hidden bg-[#f4f0e8] font-[Arimo,sans-serif] text-[#1c1915] [color-scheme:light]">
      <aside className="relative z-10 flex w-[260px] shrink-0 flex-col px-7 pt-12">
        <div className="flex items-center gap-2">
          <svg width="18" height="14" viewBox="0 0 22 16" aria-hidden>
            <rect x="0" y="4" width="3.2" height="12" rx="1" fill="#1c1915" />
            <rect x="6.2" y="0" width="3.2" height="16" rx="1" fill="#1c1915" />
            <rect x="12.4" y="6" width="3.2" height="10" rx="1" fill="#1c1915" />
            <rect x="18.6" y="2" width="3.2" height="14" rx="1" fill="#1c1915" />
          </svg>
          <span className="text-[12px] font-semibold tracking-[0.22em]">ISOMORPH</span>
        </div>
        <h1 className="mt-8 font-[Tinos,Georgia,serif] text-[34px] leading-[0.96] tracking-[-0.03em]">
          Auth
        </h1>
        <p className="mt-4 text-[13px] leading-relaxed text-[#1c1915]/70">
          Le premier état du graphe. Le compte admin ouvre le seed, et chaque menu ensuite.
        </p>
        <ul className="mt-6 space-y-1 text-[13px] text-[#1c1915]/35">
          {pages.map((item) => (
            <li key={item.id}>{item.label}</li>
          ))}
        </ul>
      </aside>
      <div className="relative min-w-0 flex-1">
        <ReactFlow
          nodes={nodes}
          edges={authEdges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          minZoom={0.4}
          maxZoom={1.5}
          nodesConnectable={false}
          elementsSelectable={false}
          onNodeDragStop={(_, node) => placeNode('auth', node.id, node.position)}
        >
          <Fit signature={`auth:${macro.mentions.length}`} />
        </ReactFlow>
      </div>
    </div>
  );
}

export function Dashboard() {
  const macro = useMacro();
  useEffect(() => {
    void boot();
  }, []);
  return <ReactFlowProvider>{macro.sessionUserId ? <Board /> : <AuthBoard />}</ReactFlowProvider>;
}
