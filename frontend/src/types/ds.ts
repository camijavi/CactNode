export type DSModule = 'trees' | 'graphs' | 'linkedLists' | 'stack' | 'queue' | 'linear';

export type NodeId = string | number;

export interface TreeNodeData {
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

export interface TraceFrame {
  step: number;
  line: number;
  description: string;
  activeIds: NodeId[];
  visitedIds: NodeId[];
  /** Algorithm output accumulated so far (visit order, removed items, ...). */
  output?: NodeId[];
  action?: string;
  pathIds?: NodeId[];
  highlightEdges?: Array<[NodeId, NodeId]>;
  activeEdge?: [NodeId, NodeId] | null;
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
  operations?: Array<{ op: string; val: string | null }>;
  startNode?: string;
}

export interface TutorialStep {
  id: string;
  stepNumber: number;
  title: string;
  explanation: string;
  codeSnippet?: string;
  highlightLine?: number;
  highlightIds?: NodeId[];
  /** When set, the learner must click this node before moving on. */
  expectedClickId?: NodeId | null;
  structure?: unknown;
  cactNodeCaption?: string;
}

export interface TutorialResponse {
  module: DSModule;
  title: string;
  steps: TutorialStep[];
}