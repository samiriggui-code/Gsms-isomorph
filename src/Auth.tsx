import { useCallback, useMemo } from 'react';
import { Fit, ReactFlow, edgeTypes, noEdges, nodeTypes } from './flow';
import { placeNode, useMacro } from './macro/memory';

export function AuthBoard() {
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
        minZoom={0.2}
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
