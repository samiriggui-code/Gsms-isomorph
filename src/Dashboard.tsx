import { useEffect, useMemo } from 'react';
import { ReactFlow, ReactFlowProvider, useReactFlow, type NodeTypes } from '@xyflow/react';
import { catalog } from './catalog';
import { MentionEdge } from './MentionEdge';
import { placeNode, signOut, useMacro } from './macro/memory';
import { boot } from './macro/scene';
import { mentionEdges } from './relations';
import { graphNodes } from './view';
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

const graphIds = catalog.map((spec) => spec.id);

function Board() {
  const macro = useMacro();
  const nodes = useMemo(
    () => graphNodes(graphIds, macro.layouts.board),
    [macro.layouts],
  );
  const edges = useMemo(() => mentionEdges(macro.mentions), [macro.mentions]);

  return (
    <div className="relative h-full bg-[#f4f0e8] [color-scheme:light]">
      <button
        type="button"
        onClick={signOut}
        className="absolute top-4 left-5 z-10 text-[12px] text-[#1c1915]/45"
      >
        Sortir
      </button>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        minZoom={0.2}
        maxZoom={1.5}
        nodesConnectable={false}
        elementsSelectable={false}
        onNodeDragStop={(_, node) => placeNode('board', node.id, node.position)}
      >
        <Fit signature={nodes.map((node) => node.id).join()} />
      </ReactFlow>
    </div>
  );
}

function AuthBoard() {
  const saved = useMacro().layouts.auth;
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
        edges={[]}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        minZoom={0.4}
        maxZoom={1.5}
        nodesConnectable={false}
        elementsSelectable={false}
        onNodeDragStop={(_, node) => placeNode('auth', node.id, node.position)}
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
