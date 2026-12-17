import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Navigate, NavLink, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Fit, ReactFlow, edgeTypes, nodeTypes } from './flow';
import { HomeDashboard } from './HomeDashboard';
import { useGraphStore } from './graph-store';
import { placeNode, signOut, useMacroSelect } from './macro/memory';
import { boot } from './macro/scene';
import { pages, type PageId } from './pages';
import { mentionEdges } from './relations';
import { actionsOf, arrange, graphNodes, placedNodes } from './view';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? 'shrink-0 rounded-full bg-[#1c1915] px-3 py-2 text-left text-[13px] text-[#f4f0e8] md:py-1.5'
    : 'shrink-0 rounded-full px-3 py-2 text-left text-[13px] text-[#1c1915]/55 md:py-1.5';

const pageIds = new Set<string>(pages.map((page) => page.id));

function ownerPage(id: string) {
  return pages.find((item) => item.id !== 'home' && item.ids.includes(id))?.id;
}

export function GraphShell() {
  const { pageId = '', entityId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const page = pages.find((item) => item.id === pageId);
  const dragged = useRef(false);
  const setView = useGraphStore((state) => state.setView);
  const mentions = useMacroSelect((state) => state.mentions);
  const viewKey = `${pageId}:${entityId ?? 'all'}`;
  const saved = useMacroSelect((state) => state.layouts[viewKey]);
  const from = (location.state as { from?: string } | null)?.from;

  useEffect(() => {
    void boot();
  }, []);

  useEffect(() => {
    if (!page) return;
    setView(entityId ? 'entity-detail' : 'global', entityId ?? null);
  }, [entityId, page, setView]);

  const shown = useMemo(() => {
    if (!page) return { nodes: [], edges: [] };
    const ids = entityId ? actionsOf(entityId, mentions) : [...page.ids];
    const nodes = entityId ? graphNodes(ids, entityId, saved) : placedNodes(ids, arrange(ids), saved);
    const visible = new Set(ids);
    const edges = mentionEdges(mentions).filter((edge) => {
      if (!visible.has(edge.source) || !visible.has(edge.target)) return false;
      if (!entityId) return true;
      return edge.source === entityId || edge.target === entityId;
    });
    return { nodes, edges };
  }, [entityId, mentions, page, saved]);

  const openGraph = useCallback(
    (id: string) => {
      const owner = ownerPage(id) ?? pageId;
      navigate(`/graph/${owner}/${id}`, { state: { from: location.pathname } });
    },
    [location.pathname, navigate, pageId],
  );
  const onNodeClick = useCallback(
    (_: unknown, node: { id: string }) => {
      if (dragged.current) {
        dragged.current = false;
        return;
      }
      if (node.id === entityId) return;
      openGraph(node.id);
    },
    [entityId, openGraph],
  );
  const onNodeDragStart = useCallback(() => {
    dragged.current = true;
  }, []);
  const onNodeDragStop = useCallback(
    (_: unknown, node: { id: string; position: { x: number; y: number } }) => {
      placeNode(viewKey, node.id, node.position);
    },
    [viewKey],
  );
  const zoomOut = useCallback(() => {
    if (from?.startsWith('/graph')) {
      navigate(from, { replace: true });
      return;
    }
    navigate(`/graph/${pageId}`, { replace: true });
  }, [from, navigate, pageId]);

  if (!page || !pageIds.has(pageId as PageId)) return <Navigate to="/graph/home" replace />;

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#f4f0e8] font-[Arimo,sans-serif] text-[#1c1915] [color-scheme:light] md:flex-row">
      <aside className="flex shrink-0 items-center gap-2 border-b border-[#e4dfd6] px-3 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 md:w-[220px] md:flex-col md:items-stretch md:overflow-auto md:border-r md:border-b-0 md:px-4 md:pt-6 md:pb-6">
        <button type="button" onClick={() => signOut()} className="shrink-0 px-1 text-[12px] text-[#1c1915]/45">
          Sortir
        </button>
        <nav className="flex min-w-0 flex-1 gap-1 overflow-x-auto md:flex-col md:overflow-visible" aria-label="Pages">
          {pages.map((item) => (
            <NavLink key={item.id} to={`/graph/${item.id}`} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="relative min-h-0 min-w-0 flex-1">
        {pageId === 'home' && !entityId ? (
          <HomeDashboard />
        ) : (
          <>
            {entityId ? (
              <button
                type="button"
                onClick={zoomOut}
                className="absolute top-3 left-3 z-10 rounded-full border border-[#1c1915]/15 bg-[#f4f0e8] px-3 py-2 text-[12px]"
              >
                Zoom arrière
              </button>
            ) : null}
            <ReactFlow
              className="h-full"
              nodes={shown.nodes}
              edges={shown.edges}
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
              <Fit signature={`${viewKey}:${shown.nodes.length}:${shown.edges.length}`} />
            </ReactFlow>
          </>
        )}
      </div>
    </div>
  );
}
