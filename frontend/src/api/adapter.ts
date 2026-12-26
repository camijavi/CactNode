import type { GraphCanvasData } from "../components/canvases";
import type { LinearCanvasData } from "../components/canvases";
import type { TreeCanvasData } from "../components/canvases";
import type {
    DSModule,
    GraphEdgeData,
    GraphNodeData,
    NodeId,
    QuizChallenge,
    SimulatorResponse,
    TraceFrame,
    TreeNodeData,
    TutorialResponse,
    TutorialStep
} from "../types/ds"


export interface RawTreeNode {
    val: number;
    x?: number;
    y?: number;
    depth?: number;
    left: RawTreeNode | null;
    right: RawTreeNode | null;
}

export interface RawGraph {
    directed?: boolean;
    nodes: Array<{ id: string; x: number; y: number }>;
    edges: Array<{ source: string; target: string }>;
}

interface RawFrame {
    step: number;
    action?: string;
    explanation?: string;
    codeLine?: number;
    //trees
    activeNode?: NodeId | null;
    outputSoFar?: NodeId[];
    structure?: RawTreeNode | null;
    //linear +  graphs
    activeIds?: NodeId[];
    visitedIds?: NodeId[];
    frontier?: NodeId[];
    currentOutput?: NodeId[];
    //path & edge animation metadata
    pathIds?: NodeId[];
    highlightEdges?: Array<[NodeId, NodeId]>;
    activeEdge?: [NodeId, NodeId] | null;
}

export interface RawSimulatorResponse {
    module: DSModule;
    mode: string;
    structure: unknown;
    frames: RawFrame[];
    pythonCode: string;
}

export interface RawChallenge {
    module?: DSModule;
    stage?: number;
    mode: string;
    timeLimit?: number;
    expectedSequence: NodeId[];
    prompt?: string;
    directive?: string;
    //trees
    modeTitle?: string;
    ruleDescription?: string;
    tree?: RawTreeNode | null;
    operations?: Array<{ op: string; val: string | null }>;
    currentElements?: string[];
    startNode?: string;
    graph?: RawGraph;
}

interface RawTutorialVisualStage {
    nodes?: Array<{ id: string; val?: number | string; x: number; y: number }>;
    edges?: Array<{ source: string; target: string }>;
    activeIds?: NodeId[];
    mode?: 'stack' | 'queue';
    elements?: string[];
}

export interface RawTutorialResponse {
    module: DSModule;
    steps: Array<{
        step: number;
        title: string;
        cactNodeScript: string;
        pythonCode?: string;
        highlightLine?: number;
        visualState?: RawTutorialVisualStage;
        expectedClickId?: NodeId | null;
    }>;
}


export function adaptTree(root: RawTreeNode | null | undefined): TreeCanvasData {
    const nodes: TreeNodeData[] = [];
    if (!root) return { nodes, rootId: null };

    const collected: Array<{ node: RawTreeNode; depth: number }> = [];
    const walk = (node: RawTreeNode | null, depth: number) => {
        if (!node) return;
        collected.push({ node, depth });
        walk(node.left, depth + 1);
        walk(node.right, depth + 1);
    };
    walk(root, 0);

    const maxDepth = Math.max(...collected.map((c) => c.depth));
    const total = collected.length;

    const inorder: number[] = [];
    const rank = (node: RawTreeNode | null) => {
        if (!node) return;
        rank(node.left);
        inorder.push(node.val);
        rank(node.right);
    };
    rank(root);

    const yTop = maxDepth <= 2 ? 0.16 : 0.1;
    const ySpan = maxDepth <= 2 ? 0.68 : 0.78;

    for (const { node, depth } of collected) {
        const idx = inorder.indexOf(node.val);
        nodes.push({
            id: node.val,
            value: node.val,
            left: node.left?.val ?? null,
            right: node.right?.val ?? null,
            x: total === 1 ? 0.5 : 0.15 + (idx / (total - 1)) * 0.7,
            y: maxDepth === 0 ? 0.5 : yTop + (depth / maxDepth) * ySpan,
        });
    }
    return { nodes, rootId: root.val };
}


export function adaptGraph(raw: RawGraph | null | undefined, mode?: string): GraphCanvasData {
    const nodes: GraphNodeData[] = (raw?.nodes ?? []).map((n) => ({ id: n.id, x: n.x, y: n.y }));
    const edges: GraphEdgeData[] = (raw?.edges ?? []).map((e) => ({ from: e.source, to: e.target }));
    return {
        nodes,
        edges,
        directed: raw?.directed ?? false,
        frontier: [],
        frontierLabel: mode === 'bfs' ? 'Queue' : mode === 'dfs' ? 'Stack' : 'Frontier',
    };
}

export function adaptLinear(mode: string, elements: NodeId[]): LinearCanvasData {
    return {
        mode: mode === 'queue' ? 'queue' : 'stack',
        items: elements.map((value) => ({ id: value, value })),
    };
}


function adaptTutorialTree(state: RawTutorialVisualStage): TreeCanvasData {
    const rawNodes = state.nodes ?? [];
    const byId = new Map(rawNodes.map((n) => [n.id, n]));
    const links = new Map<string, { left: NodeId | null; right: NodeId | null }>();
    for (const edge of state.edges ?? []) {
        const parent = byId.get(edge.source);
        const child = byId.get(edge.target);
        if (!parent || !child) continue;
        const entry = links.get(parent.id) ?? { left: null, right: null };
        if (child.x < parent.x) entry.left = child.id;
        else entry.right = child.id;
        links.set(parent.id, entry);
    }

    return {
        nodes: rawNodes.map((n) => ({
            id: n.id,
            value: n.val ?? n.id,
            x: n.x,
            y: n.y,
            left: links.get(n.id)?.left ?? null,
            right: links.get(n.id)?.right ?? null,
        })),
        rootId: rawNodes[0]?.id ?? null,
    }
}


function splitCode(code: string | undefined): string[] {
    return code ? code.replace(/\r\n/g, '\n').split('\n') : [];
}

export function adaptSimulation(module: DSModule, raw: RawSimulatorResponse): SimulatorResponse {
    const mode = raw.mode;
    let structure: unknown;
    if (module === 'trees') structure = adaptTree(raw.structure as RawTreeNode | null);
    else if (module === 'graphs') structure = adaptGraph(raw.structure as RawGraph, mode);
    else structure = adaptLinear(mode, []);

    const frames: TraceFrame[] = raw.frames.map((f) => {
        const base = {
            step: f.step,
            line: f.codeLine ?? 0,
            description: f.explanation ?? '',
            action: f.action,
            pathIds: f.pathIds,
            highlightEdges: f.highlightEdges,
            activeEdge: f.activeEdge ?? null,
        }

        if (module === 'trees') {
            return {
                ...base,
                activeIds: f.activeNode !== null && f.activeNode !== undefined ? [f.activeNode] : [],
                visitedIds: f.outputSoFar ?? [],
                output: f.outputSoFar ?? [],
                structure: f.structure ? adaptTree(f.structure) : undefined,
            };
        }

        if (module === 'graphs') {
            return {
                ...base,
                activeIds: f.activeIds ?? [],
                visitedIds: f.visitedIds ?? [],
                output: f.currentOutput ?? f.visitedIds ?? [],
                structure: { ...(structure as GraphCanvasData), frontier: f.frontier ?? [] },
            };
        }

        return {
            ...base,
            activeIds: f.activeIds ?? [],
            visitedIds: [],
            output: f.currentOutput ?? [],
            structure: adaptLinear(mode, f.frontier ?? []),
        };
    });

    return { module, operation: mode, frames, code: splitCode(raw.pythonCode), structure };
}

let challengeCounter = 0;

const QUIZ_HINTS: Record<string, string> = {
    preorder: 'Pre-order visits Root -> Left -> Right.',
    inorder: 'In-order visits Left → Root → Right — in a BST that is sorted order!',
    postorder: 'Post-order visits Left → Right → Root — the root is always last.',
    stack: 'Stacks are LIFO: the most recently pushed element leaves first.',
    queue: 'Queues are FIFO: the element waiting longest leaves first.',
    bfs: 'BFS explores level by level using a queue — visit all neighbours before going deeper.',
    dfs: 'DFS dives as deep as possible using a stack before backtracking.',
}

export function adaptChallenge(fallbackModule: DSModule, raw: RawChallenge): QuizChallenge {
  const module = raw.module ?? fallbackModule;
  const stage = raw.stage ?? 1;
  const mode = raw.mode;
  let title: string;
  let prompt: string;
  let structure: unknown;

  if (module === 'trees') {
    const modeTitle = raw.modeTitle ?? mode;
    title = `${modeTitle} Traversal`;
    prompt = `Click the nodes in ${modeTitle} order (${raw.ruleDescription ?? ''}).`;
    structure = adaptTree(raw.tree);
  } else if (module === 'graphs') {
    title = `${mode.toUpperCase()} Pathfinder`;
    prompt = raw.prompt ?? `Click the nodes in ${mode.toUpperCase()} order.`;
    structure = adaptGraph(raw.graph, mode);
  } else {
    title = `${mode === 'queue' ? 'Queue' : 'Stack'} Packet Sorter`;
    prompt = raw.prompt ?? 'Click the element that will be removed next.';
    structure = adaptLinear(mode, raw.currentElements ?? []);
  }

  challengeCounter += 1;
  return {
    id: `${module}-${mode}-${stage}-${challengeCounter}`,
    module,
    stage,
    title: raw.directive ?? title,
    prompt,
    operation: mode,
    expectedSequence: raw.expectedSequence ?? [],
    timeLimitSeconds: raw.timeLimit ?? 30,
    structure,
    hint: QUIZ_HINTS[mode],
    operations: raw.operations,
    startNode: raw.startNode,
  };
}

export function adaptTutorial(module: DSModule, title: string, raw: RawTutorialResponse): TutorialResponse {
    const steps: TutorialStep[] = raw.steps.map((s) =>{
        const state = s.visualState ?? {};
        let structure: unknown;
        if (module === 'trees') structure = adaptTutorialTree(state);
        else if (module === 'graphs') structure = adaptGraph({nodes: state.nodes ?? [], edges: state.edges ?? []});
        else structure = adaptLinear(state.mode ?? 'stack', state.elements ?? []);

        return {
            id: `${module}-${s.step}`,
            stepNumber: s.step,
            title: s.title,
            explanation: s.cactNodeScript,
            cactNodeCaption: s.cactNodeScript,
            codeSnippet: s.pythonCode,
            highlightLine: s.highlightLine,
            highlightIds: state.activeIds ?? [],
            expectedClickId: s.expectedClickId ?? null,
            structure,
        };
    });
    return {module, title, steps};
}