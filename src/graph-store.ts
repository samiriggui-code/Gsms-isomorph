import type { Edge, Node } from '@xyflow/react';
import { create } from 'zustand';
import { allNodes } from './view';

export type GraphView = 'global' | 'entity-detail';

type GraphState = {
  nodes: Node[];
  edges: Edge[];
  activeView: GraphView;
  selectedEntityId: string | null;
  setEdges: (edges: Edge[]) => void;
  moveNode: (id: string, position: { x: number; y: number }) => void;
  setView: (activeView: GraphView, selectedEntityId: string | null) => void;
};

/** One graph for every route. A page only changes which part is shown. */
export const useGraphStore = create<GraphState>((set) => ({
  nodes: allNodes(),
  edges: [],
  activeView: 'global',
  selectedEntityId: null,
  setEdges: (edges) => set({ edges }),
  moveNode: (id, position) =>
    set((state) => ({
      nodes: state.nodes.map((node) => (node.id === id ? { ...node, position } : node)),
    })),
  setView: (activeView, selectedEntityId) => set({ activeView, selectedEntityId }),
}));
