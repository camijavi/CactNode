import type { NodeId } from '../../types/ds';

export interface CanvasProps<T = unknown> {
  data: T;
  activeIds?: NodeId[];
  visitedIds?: NodeId[];
  pathNodeIds?: NodeId[];
  highlightEdges?: Array<[NodeId, NodeId]>;
  activeEdge?: [NodeId, NodeId] | null;
  frameKey?: string | number;
  wrongId?: NodeId | null;
  activeAction?: string;
  variant?: 'dark' | 'light';
  onNodeClick?: (id: NodeId) => void;
}