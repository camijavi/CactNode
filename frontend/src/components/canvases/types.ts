import type { NodeId } from "../../types/ds";

export interface CanvasProps<T = unknown>{
    data: T;
    activeIds?: NodeId[];
    visitedIds?: NodeId[];
    wrongId?: NodeId | null;
    onNodeClick?: (id: NodeId) => void;
}