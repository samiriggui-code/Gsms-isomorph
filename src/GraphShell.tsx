import { useCallback, useEffect, useMemo, useRef } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import { titleOf } from './catalog';
import { Fit, ReactFlow, edgeTypes, nodeTypes } from './flow';
import { useGraphStore } from './graph-store';
import { signOut, useMacroSelect } from './macro/memory';
import { boot } from './macro/scene';
import { mentionEdges } from './relations';
import { actionsOf } from './view';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? 'shrink-0 rounded-full bg-[#1c1915] px-3 py-2 text-left text-[13px] text-[#f4f0e8] md:py-1.5'
    : 'shrink-0 rounded-full px-3 py-2 text-left text-[13px] text-[#1c1915]/55 md:py-1.5';

export function GraphShell() {
  const { entityId } = useParams();
  const navigate = useNavigate();
  const dragged = useRef(false);
  const nodes = useGraphStore((state) => state.nodes);
  const edges = useGraphStore((state) => state.edges);
  const setEdges = useGraphStore((state) => state.setEdges);
  const moveNode = useGraphStore((state) => state.moveNode);
  const setView = useGraphStore((state) => state.setView);
  const mentions = useMacroSelect((state) => state.mentions);

  useEffect(() => {
    void boot();
  }, []);

  useEffect(() => {
    setEdges(mentionEdges(mentions));
  }, [mentions, setEdges]);

  useEffect(() => {
    setView(entityId ? 'entity-detail' : 'global', entityId ?? null);
  }, [entityId, setView]);

  const visibleIds = useMemo(() => {
    if (!entityId) return null;
    return new Set(actionsOf(entityId, mentions));
  }, [entityId, mentions]);

  const shownNodes = useMemo(
    () => (visibleIds ? nodes.filter((node) => visibleIds.has(node.id)) : nodes),
    [nodes, visibleIds],
  );
  const shownEdges = useMemo(() => {
    if (!visibleIds || !entityId) return edges;
    return edges.filter(
      (edge) =>
        visibleIds.has(edge.source) &&
        visibleIds.has(edge.target) &&
        (edge.source === entityId || edge.target === entityId),
    );
  }, [edges, visibleIds, entityId]);

  const onNodeClick = useCallback(
    (_: unknown, node: { id: string }) => {
      if (dragged.current) {
        dragged.current = false;
        return;
      }
      navigate(`/graph/${node.id}`);
    },
    [navigate],
  );
  const onNodeDragStart = useCallback(() => {
    dragged.current = true;
  }, []);
  const onNodeDragStop = useCallback(
    (_: unknown, node: { id: string; position: { x: number; y: number } }) => {
      moveNode(node.id, node.position);
    },
    [moveNode],
  );

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#f4f0e8] font-[Arimo,sans-serif] text-[#1c1915] [color-scheme:light] md:flex-row">
      <aside className="flex shrink-0 items-center gap-2 border-b border-[#e4dfd6] px-3 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 md:w-[220px] md:flex-col md:items-stretch md:overflow-auto md:border-r md:border-b-0 md:px-4 md:pt-6 md:pb-6">
        <button type="button" onClick={() => signOut()} className="shrink-0 px-1 text-[12px] text-[#1c1915]/45">
          Sortir
        </button>
        <nav className="flex min-w-0 flex-1 gap-1 overflow-x-auto md:flex-col md:overflow-visible" aria-label="Pages">
          <NavLink to="/graph" end className={linkClass}>
            Global
          </NavLink>
          {nodes.map((node) => (
            <NavLink key={node.id} to={`/graph/${node.id}`} className={linkClass}>
              {titleOf(node.id)}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="relative min-h-0 min-w-0 flex-1">
        {entityId ? (
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="absolute top-3 left-3 z-10 rounded-full border border-[#1c1915]/15 bg-[#f4f0e8] px-3 py-2 text-[12px]"
          >
            Retour
          </button>
        ) : null}
        <ReactFlow
          className="h-full"
          nodes={shownNodes}
          edges={shownEdges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          minZoom={0.15}
          maxZoom={1.5}
          nodesConnectable={false}
          elementsSelectable={false}
          onNodeClick={onNodeClick}
          onNodeDragStart={onNodeDragStart}
          onNodeDragStop={onNodeDragStop}
        >
          <Fit signature={`${entityId ?? 'global'}:${shownNodes.length}:${shownEdges.length}`} />
        </ReactFlow>
      </div>
    </div>
  );
}
