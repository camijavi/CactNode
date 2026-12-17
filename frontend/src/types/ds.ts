export type DSModule = 'trees' | 'graphs' | 'linkedLists';

export type NodeId = string | number;

export interface TreenNodeData {
    id: NodeId;
    value: number | string;
    left?: NodeId | null;
    right?: NodeId | null;
    x?: number;
    y?: number;
}

export interface GraphNodeData {
    id: NodeId;
    label?: string;
    x: number;
    y: number;
}

export interface GraphEdgeData {
    from: NodeId;
    to: NodeId;
    weight?: number;
    directed?: boolean;
}

export interface LinkedListNodeData {
    id: NodeId;
    value: number | string;
    next?: NodeId | null;
    prev?: NodeId | null;
}

export interface TraceFrame {
    step: number;
    line: number;
    description: string;
    activeIds: NodeId[];
    visitedIds: NodeId[];
    highlightEdges?: Array<[NodeId, NodeId]>;
    auxiliary?: Record<string, unknown>;
    structure?: unknown;
}

export interface SimulatorResponse {
    module: DSModule;
    operation: string;
    frames: TraceFrame[];
    code: string[];
    structure?: unknown;
}

export interface QuizChallenge {
    id: string;
    module: DSModule;
    stage: number;
    title: string;
    prompt: string;
    operation: string;
    expectedSequence: NodeId[];
    timeLimitSeconds: number;
    structure: unknown;
    hint?: string;
}

export interface TutorialStep {
    id: string;
    stepNumber: number;
    title: string;
    explanation: string;
    codeSnippet?: string;
    highlightIds: NodeId[];
    structure?: unknown;
    cactNodeCaption?: string;
}

export interface TutorialResponse {
    module: DSModule;
    title: string;
    steps: TutorialStep[];
}