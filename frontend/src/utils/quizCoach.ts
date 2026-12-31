import type { GraphCanvasData } from '../components/canvases/GraphCanvas';
import type { LinearCanvasData } from '../components/canvases/LinearCanvas';
import type { TreeCanvasData } from '../components/canvases/TreeCanvas';
import type { WrongClickDetail } from '../hooks/useQuizEngine';
import type { DSModule, NodeId, QuizChallenge } from '../types/ds';
import type { CactNodeExpression, CactNodeMood, CactNodeMotion, CactNodePose } from '../cactnode';

export interface OperationGuide {
    label: string;
    shortRule: string;
    detailedRule: string;
    chalkboardSnippet: string;
    tabletCode: string;
    badgeClass: string;
}

export const OPERATION_GUIDES: Record <string, OperationGuide> = {
  inorder: {
    label: 'In-Order Traversal',
    shortRule: 'Left → Root → Right',
    detailedRule:
      'Explore the full left subtree, visit the current node, then explore the right subtree. In a BST this visits nodes in ascending sorted order!',
    chalkboardSnippet: 'inorder(node.left)',
    tabletCode: 'L -> Root -> R',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-700',
  },
  preorder: {
    label: 'Pre-Order Traversal',
    shortRule: 'Root → Left → Right',
    detailedRule:
      'Visit each parent node FIRST, then walk its entire left subtree before stepping into its right subtree.',
    chalkboardSnippet: 'visit(node.val)',
    tabletCode: 'Root -> L -> R',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-700',
  },
  postorder: {
    label: 'Post-Order Traversal',
    shortRule: 'Left → Right → Root',
    detailedRule:
      'Finish both the left and right subtrees completely before visiting their parent. The overall root is always LAST.',
    chalkboardSnippet: 'postorder(right)',
    tabletCode: 'L -> R -> Root',
    badgeClass: 'border-violet-200 bg-violet-50 text-violet-700',
  },
  stack: {
    label: 'Stack (LIFO)',
    shortRule: 'Last-In, First-Out • TOP leaves first',
    detailedRule:
      'A Python list stack appends and pops at the TOP in O(1). The most recently pushed item is always removed next.',
    chalkboardSnippet: 'stack.pop() # TOP',
    tabletCode: 'stack[-1]',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  queue: {
    label: 'Queue (FIFO)',
    shortRule: 'First-In, First-Out • FRONT leaves first',
    detailedRule:
      'collections.deque removes from the FRONT with popleft() in O(1). The item waiting longest leaves next.',
    chalkboardSnippet: 'q.popleft() # O(1)',
    tabletCode: 'queue[0]',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  },
  bfs: {
    label: 'Breadth-First Search (BFS)',
    shortRule: 'Level-by-Level • Queue (FIFO)',
    detailedRule:
      'Start at the seed node, then visit every direct neighbor at distance 1 (alphabetically) before moving to distance 2.',
    chalkboardSnippet: 'queue.popleft()',
    tabletCode: "deque(['A'])",
    badgeClass: 'border-cyan-200 bg-cyan-50 text-cyan-700',
  },
  dfs: {
    label: 'Depth-First Search (DFS)',
    shortRule: 'Dive Deep First • Stack (LIFO)',
    detailedRule:
      'Start at the seed node and follow the first unvisited neighbor all the way down a branch before backtracking.',
    chalkboardSnippet: 'stack.pop() # DFS',
    tabletCode: "stack = ['A']",
    badgeClass: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700',
  },
}

export function getOperationGuide(operation: string): OperationGuide {
    const key = operation.toLowerCase();
    return (
        OPERATION_GUIDES[key] ?? {
            label: operation.toUpperCase(),
            shortRule: 'Follow the algorithm order step by step',
            detailedRule: 'Click each node in the exact sequence visited by the algorithm.',
            chalkboardSnippet: 'step(node)',
            tabletCode: '[0, 1, 2]',
            badgeClass: 'border-slate-200 bg-slate-50 text-slate-700',
        }
    );
}

export interface QuizModeOption {
    value: string;
    label: string;
    shortRule: string;
}

export const QUIZ_MODE_OPTIONS: Record<'trees' | 'linear' | 'graphs', QuizModeOption[]> = {
    trees: [
        {value: 'inorder', label: 'In-Order', shortRule: 'L → Root → R' },
        {value: 'preorder', label: 'Pre-Order', shortRule: 'Root → L → R'},
        {value: 'postorder', label: 'Post-Order', shortRule: 'L → R → Root'},
    ],
    linear: [
        {value: 'stack', label: 'Stack (LIFO)', shortRule: 'Pop TOP'},
        {value: 'queue', label: 'Queue (FIFO)', shortRule: 'Dequeue FRONT'},
    ],
    graphs: [
        {value: 'bfs', label: 'BFS', shortRule: 'Level-by-Level'},
        {value: 'dfs', label: 'DFS', shortRule: 'Deep First'},
    ],
};


export function getCanonicalModuleKey(module: DSModule): 'trees' | 'linear' | 'graphs' {
    if(module === 'linear' || module === 'stack' || module === 'queue') return 'linear';
    if (module === 'graphs') return 'graphs';
    return 'trees';
}


export interface WrongFeedbackResult {
    title: string;
    message: string;
    tip: string;
    isDuplicate: boolean;
}

export function WrongFeedbackRsult (
    challenge: QuizChallenge,
    detail: WrongClickDetail,
    selectedSequence: NodeId[],
    modeType: 'quiz' | 'survival',
): WrongFeedbackResult {
    const clicked = String(detail.clickedId);
    const expected = detail.expectedId !== undefined ? String(detail.expectedId) : '';
    const op = challenge.operation.toLowerCase();
    const guide = getOperationGuide(op);

    if (detail.kind === 'alreadySelected'){
        const prevStep = (detail.previousStepIndex ?? 0) + 1;
        return {
            title: `Already Visited (#${prevStep})`,
            message: `You already selected node ${clicked} at step #${prevStep}. Pick the next unvisited node — no heart or time lost!`,
            tip: `Rule reminder: ${guide.shortRule}`,
            isDuplicate: true, 
        }
    };


    const penaltyLabel = modeType === 'survival'
        ? `-1 heart & -${detail.penaltySeconds}s`
        : `-${detail.penaltySeconds}s & -1 heart`;

    if (challenge.module === 'trees'){
        const treeData = challenge.structure as TreeCanvasData | undefined;
        const nodes = treeData?.nodes ?? [];
        const visitedSet = new Set(selectedSequence.map(String));
        const clickedNode = nodes.find((n) => String(n.id) === clicked);

        if (op === 'inorder'){
            const clickedNum = Number(clicked);
            const expectedNum = Number(expected);
            if (!Number.isNaN(clickedNum) && !Number.isNaN(expectedNum) && clickedNum > expectedNum){
                return {
                   title: `Not quite node ${clicked} (${penaltyLabel})`,
                    message: `Not quite! ${clicked} comes later — there is still a smaller unvisited node to its left. In-Order (Left → Root → Right) always visits a BST from smallest to largest.`,
                    tip: 'Scan for the smallest unvisited value in the leftmost branch first.',
                    isDuplicate: false, 
                };
            }
            return {
                title: `Not quite node ${clicked} (${penaltyLabel})`,
                message: `Not quite! Node ${clicked} isn't next in In-Order traversal. Remember Left → Root → Right: finish the left subtree before visiting a parent.`,
                tip: 'In a BST, In-Order produces strictly ascending numbers.',
                isDuplicate: false,
            };
        }
        if (op === 'preorder'){
            if(detail.stepIndex === 0){
                return{
                    title: `Not quite node ${clicked} (${penaltyLabel})`,
                    message: `Not quite! Pre-Order (Root → Left → Right) always begins at the very top root node before visiting any children.`,
                    tip: 'Look at the top-most node of the tree for Step #1.',
                    isDuplicate: false,
                };
            }
            return {
                title: `Not quite node ${clicked} (${penaltyLabel})`,
                message: `Not quite! Node ${clicked} isn't next in Pre-Order. Visit each parent first, then completely finish its left branch before moving to the right branch.`,
                tip: 'Rule: Root → Left → Right (top-down, left before right).',
                isDuplicate: false,
            };
        }

        if (op === 'postorder'){
            const hasUnvisitedLeft =
                clickedNode?.left !== undefined &&
                clickedNode?.left !== null &&
                !visitedSet.has(String(clickedNode.left));
            const hasUnvisitedRight =
                clickedNode?.right !== undefined &&
                clickedNode?.right !== null &&
                !visitedSet.has(String(clickedNode.right));


            if (hasUnvisitedLeft || hasUnvisitedRight){
                return {
                    title: `Not quite node ${clicked} (${penaltyLabel})`,
                    message: `Not quite! Node ${clicked} still has unvisited ${
                        hasUnvisitedLeft && hasUnvisitedRight
                            ? 'left and right children'
                            : hasUnvisitedLeft
                            ? 'left child'
                            : 'right child'
                        }. Post-Order (Left → Right → Root) visits BOTH children before their parent!`,
                    tip: 'Look lower down for a leaf node whose children are already done.',
                    isDuplicate: false,
                };
            }
            return {
                title: `Not quite node ${clicked} (${penaltyLabel})`,
                message: `Not quite! Node ${clicked} isn't next in Post-Order. Finish the entire left subtree before stepping into the right subtree, and click the root last.`,
                tip: 'Rule: Left → Right → Root (bottom-up, leaves first).',
                isDuplicate: false,
            };
        }
    }

    if (challenge.module === 'linear' || op === 'stack' || op === 'queue') {
        if (op === 'stack'){
            return {
                title: `Not quite '${clicked}' (${penaltyLabel})`,
                message: `Not quite! '${clicked}' is buried inside the stack, not on top. A Stack is LIFO (Last-In, First-Out) — pop() always removes the TOP element.`,
                tip: 'Look for the slot pointed to by the blue TOP arrow.',
                isDuplicate: false,
            };
        }
        return {
            title: `Not quite '${clicked}' (${penaltyLabel})`,
            message: `Not quite! '${clicked}' isn't at the front of the queue. A Queue is FIFO (First-In, First-Out) — dequeue() / popleft() always removes the FRONT item.`,
            tip: 'Look directly beneath the green FRONT pointer on the left.',
            isDuplicate: false,
        };
    }

    if (challenge.module === 'graphs'){
        if (detail.stepIndex === 0){
            return {
                title: `Not quite '${clicked}' (${penaltyLabel})`,
                message: `Not quite! ${op.toUpperCase()} must begin at the start node '${expected}' first before exploring any neighbors.`,
                tip: `Click start node '${expected}' for Step #1.`,
                isDuplicate: false,
            };
        }
        if (op === 'bfs'){
            return {
                title: `Not quite '${clicked}' (${penaltyLabel})`,
                message: `Not quite! '${clicked}' isn't next in BFS. Breadth-First Search uses a Queue to finish all direct neighbors of the earliest visited node (alphabetical order) before going deeper.`,
                tip: 'Check the unvisited neighbors of your earliest expanded node first.',
                isDuplicate: false,
            };
        }
        return {
            title: `Not quite '${clicked}' (${penaltyLabel})`,
            message: `Not quite! '${clicked}' isn't next in DFS. Depth-First Search dives along the alphabetically first unvisited neighbor as far as possible before backtracking.`,
            tip: 'Stay on the current deepest node and take its first unvisited neighbor.',
            isDuplicate: false,
        };
    }

    return {
        title: `Not quite node ${clicked} (${penaltyLabel})`,
        message: `Not quite! Node ${clicked} is not step #${detail.stepIndex + 1} in ${guide.label}.`,
        tip: `Rule: ${guide.shortRule}`,
        isDuplicate: false,
    }
}


export function buildProgresssiveHint(challenge: QuizChallenge, selectedSequence: NodeId[]): string {
    const stepNum = selectedSequence.length + 1;
    const op = challenge.operation.toLowerCase();

    if(challenge.module === 'trees'){
        if (op === 'inorder'){
            return stepNum === 1
                ? 'Step #1 Hint: Go all the way down the left edge — in a BST, In-Order starts at the smallest number!'
                : `Step #${stepNum} Hint: In-Order visits Left → Root → Right, so pick the next smallest unvisited value in the tree.`;
        }
        if (op === 'preorder'){
            return stepNum === 1
                ? 'Step #1 Hint: Pre-Order (Root → Left → Right) ALWAYS starts at the top-most root node!'
                : `Step #${stepNum} Hint: From node ${String(selectedSequence[selectedSequence.length - 1])}, try its left child first; if none is unvisited, backtrack up to the nearest unvisited right child.`;
        }
        if (op === 'postorder'){
            return stepNum === 1
                ? 'Step #1 Hint: Post-Order (Left → Right → Root) starts at the deepest left leaf node (no children!).'
                : `Step #${stepNum} Hint: Never click a parent while it still has unvisited children — finish the left subtree, then the right subtree, then the parent.`;
        }
    }

    if(challenge.module === 'linear' || op === 'stack' || op === 'queue'){
        return op === 'stack'
      ? 'Hint: Stacks are LIFO (Last-In, First-Out). Click the single element at the very TOP arrow!'
      : 'Hint: Queues are FIFO (First-In, First-Out). Click the single element at the green FRONT pointer!';
    }

    if (challenge.module === 'graphs'){
        const start = challenge.startNode ?? String(challenge.expectedSequence[0] ?? 'A');
        if (stepNum === 1){
            return `Step #1 Hint: Always start by clicking the designated start node '${start}'!`;
        }
        if (op === 'bfs'){
            return `Step #${stepNum} Hint: BFS expands level-by-level! Look at the earliest visited node that still has an unvisited neighbor, and pick its alphabetically first neighbor.`;
        }
        const last = String(selectedSequence[selectedSequence.length - 1]);
        return `Step #${stepNum} Hint: DFS dives deep! Check if '${last}' has an unvisited neighbor (pick alphabetically first); otherwise backtrack to the most recent node that does.`;
    }
    return challenge.hint ?? 'Follow the algorithm rule carefully and click the next node.';
}


export interface CoachVisualState {
    expression: CactNodeExpression;
    pose: CactNodePose;
    motion: CactNodeMotion;
    mood: CactNodeMood;
    captionTitle: string;
    caption: string;
    codeSnippet: string;
    thoughtText: string;
    successText: string;
    tabletCode: string;
}

export interface ResolveCoachStateInput {
    modeType: 'quiz' | 'survival';
    challenge: QuizChallenge;
    status: 'idle' | 'playing' | 'won' | 'lost';
    isPaused: boolean;
    isGameOver?: boolean;
    roundTimedOutWithHearts?: boolean;
    stageOrRound: number;
    timeLeft: number;
    timeLimit: number;
    hearts: number;
    maxHearts: number;
    mistakes: number;
    selectedSequence: NodeId[];
    consecutiveCorrect: number;
    recoveredFromMistake: boolean;
    idleSeconds: number;
    lastWrongClick: WrongClickDetail | null;
    wrongFeedback: WrongFeedbackResult | null;
    hintActive: boolean;
    hintText: string | null;
    mascotPepTalk: string | null;
    survivalStreak?: number;
    survivalMultiplier?: number;
    survivalScore?: number;
}

export function resolveCoachVisualState(input: ResolveCoachStateInput): CoachVisualState {
      const {
        modeType,
        challenge,
        status,
        isPaused,
        isGameOver = false,
        roundTimedOutWithHearts = false,
        stageOrRound,
        timeLeft,
        timeLimit,
        hearts,
        mistakes,
        selectedSequence,
        consecutiveCorrect,
        recoveredFromMistake,
        idleSeconds,
        lastWrongClick,
        wrongFeedback,
        hintActive,
        hintText,
        mascotPepTalk,
        survivalStreak = 0,
        survivalMultiplier = 1,
        survivalScore = 0,
  } = input ;

  const guide = getOperationGuide(challenge.operation);
  const total = challenge.expectedSequence.length;
  const done = selectedSequence.length;
  const remaining = Math.max(0, total - done);
  const progressRatio = total > 0 ? done / total : 0 ;
  const outOfHearts = hearts <= 0;

  const baseProps = {
    codeSnippet: guide.chalkboardSnippet,
    thoughtText: 'Check rule?',
    successText: modeType === 'survival' ? 'Round Clear!' : 'Stage Clear!',
    tabletCode: guide.tabletCode,
  };

  const isActivelyPlaying = status === 'playing' && !isPaused && !roundTimedOutWithHearts;
  const isLowTime = isActivelyPlaying && (timeLeft <= 8 || (timeLimit > 0 && timeLeft / timeLimit <= 0.22));

  let resolved: CoachVisualState;
  
  if (status === 'won' && !isGameOver) {
    const isFlawless = mistakes === 0 || (modeType === 'survival' && survivalStreak >= 2);
    if (isFlawless){
        resolved = {
            ...baseProps,
            expression: 'excited',
            pose: 'success',
            motion: 'jump',
            mood: 'happy',
            successText: modeType === 'survival' ? 'Hot Streak!' : 'Flawless!',
            captionTitle: modeType === 'survival' ? `Round ${stageOrRound} Cleared!` : `Flawless Stage ${stageOrRound}!`,
            caption: modeType === 'survival'
                ? `Boom! Flawless round (${survivalMultiplier}x multiplier)! Ready for the next challenge?`
                : `Zero mistakes! You traced ${guide.label} like a pro with ${timeLeft}s to spare!`,
        };
    } else {
        resolved = {
            ...baseProps,
            expression: 'proud',
            pose: 'success',
            motion: 'jump',
            mood: 'happy',
            successText: 'Nice Job!',
            captionTitle: 'Stage Cleared!',
            caption: 
                modeType === 'survival'
                    ?  `Great comeback on Round ${stageOrRound}! You kept your cool and nailed the sequence.`
                    : `Proud of that comeback! You fixed ${mistakes === 1 ? 'a slip' : `${mistakes} slips`} and locked in the full ${guide.label} order.`,
        };
    }
  }

  else if (roundTimedOutWithHearts && !isGameOver){
    resolved = {
        ...baseProps,
        expression: 'thinking',
        pose: 'thinking',
        motion: 'none',
        mood: 'warning',
        thoughtText: 'Time up!',
        captionTitle:  `Round ${stageOrRound} Time Up (-1 Heart)`,
        caption: `Time ran out, so that cost 1 heart (${hearts} left). Review the expected sequence below, then hit Next Round when ready!`,
    }
  }
  else if (isGameOver || status === 'lost'){
    resolved = {
        ...baseProps,
        expression: 'gentle',
        pose: 'idle',
        motion: 'none',
        mood: 'warning',
        captionTitle:
            modeType === 'survival'
            ? 'Run Complete'
            : outOfHearts
                ? 'Out of Hearts'
                : 'Time Up',
        caption:
        modeType === 'survival'
            ? wrongFeedback
                ?  `${wrongFeedback.message} You reached Round ${stageOrRound} with ${survivalScore} points — compare the expected order below, then jump back in!`
                : `Nice effort! You reached Round ${stageOrRound} with ${survivalScore} points. Compare the expected order below to spot the tricky step, then jump back in!`
            
            : wrongFeedback
                ? `${wrongFeedback.message} Check the Expected Order below to see the full path, then retry!`
                : `No worries! Compare your sequence with the Expected Order below so the ${guide.shortRule} pattern clicks, then try again.`,
    };
  }

  else if (hintActive && hintText){
    resolved = {
        ...baseProps,
        expression: 'wink',
        pose: 'teaching',
        motion: 'none',
        mood: 'hint',
        captionTitle: 'CactNode Hint',
        caption: hintText,
    };
  } else if (mascotPepTalk){
    resolved = {
        ...baseProps,
        expression: 'wink',
        pose: 'idle',
        motion: 'none',
        mood: 'happy',
        captionTitle: 'Quick Boost',
        caption: mascotPepTalk,
    };
  }

  else if (lastWrongClick && wrongFeedback){
    if (wrongFeedback.isDuplicate){
        resolved = {
            ...baseProps,
            expression: 'thinking',
            pose: 'thinking',
            motion: 'none',
            mood: 'hint',
            thoughtText: 'Already got it!',
            captionTitle: wrongFeedback.title,
            caption: wrongFeedback.message,
        };
    } else if (hearts === 1){
        resolved = {
            ...baseProps,
            expression: 'surprised',
            pose: 'thinking',
            motion: 'none',
            mood: 'warning',
            thoughtText: 'Last heart!',
            captionTitle: `${wrongFeedback.title} • Last Heart!`,
            caption: `${wrongFeedback.message} Deep breath — you still got this!`,
        }; 
    }
        else if (mistakes >= 2) {
            resolved = {
                ...baseProps,
                expression: 'thinking',
                pose: 'thinking',
                motion: 'none',
                mood: 'warning',
                thoughtText: 'Check rule!',
                captionTitle: wrongFeedback.title,
                caption: wrongFeedback.message,
            };
    }
    else {
        resolved = {
            ...baseProps,
            expression: 'confused',
            pose: 'thinking',
            motion: 'none',
            mood: 'warning',
            thoughtText: 'Not next!',
            captionTitle: wrongFeedback.title,
            caption: wrongFeedback.message,
        }
    }
  }

  else if (isPaused) {
    resolved = {
        ...baseProps,
        expression: 'sleepy',
        pose: 'neutral',
        motion: 'idle',
        mood: 'idle',
        captionTitle: 'Timer Paused',
        caption: 'Taking a breather! Review the diagram and rule at your own pace, then hit Resume to continue.',
    };
  }

  else if (isLowTime || (modeType === 'survival' && hearts === 1 && done === 0)) {
    resolved = {
        ...baseProps,
        expression: isLowTime ? 'nervous' : 'surprised',
        pose: 'idle',
        motion: isLowTime ? 'nervous' : 'walkAround',
        mood: 'warning',
        captionTitle: isLowTime ? `Hurry • ${timeLeft}s Left!` : 'Last Heart — Stay Sharp!',
        caption: isLowTime
            ? `Only ${timeLeft} seconds left! Trust the ${guide.shortRule} rule — ${remaining} ${remaining === 1 ? 'node' : 'nodes'} to go!`
            : `Down to your last heart! Take a steady second to trace ${guide.shortRule} before clicking.`,
    };
  }

  else if (idleSeconds >= 10){
    resolved = {
        ...baseProps,
        expression: 'sleepy',
        pose: 'neutral',
        motion: 'idle',
        mood: 'idle',
        captionTitle: 'Still thinking?',
        caption: `Psst… still tracing step #${done + 1}? Click Hint anytime for a nudge on ${guide.shortRule}!`,
    };
  }

  else if(recoveredFromMistake && done > 0){
    resolved = {
        ...baseProps,
        expression: 'gentle',
        pose: 'idle',
        motion: 'none',
        mood: 'happy',
        captionTitle: 'Great Recovery!',
        caption: `Spot on! That puts you right back on track. ${remaining} ${remaining === 1 ? 'step' : 'steps'} left — keep following ${guide.shortRule}.`,
    };
  }

  else if ((total > 1 && remaining === 1 || consecutiveCorrect >= 3 || (modeType === 'survival' && survivalMultiplier >= 1.5 && done > 0))){
    resolved = {
        ...baseProps,
        expression: 'smilingEyes',
        pose: 'idle',
        motion: 'walk',
        mood: 'happy',
        captionTitle: remaining === 1 ? 'Final Node!' : 'On a Roll!',
        caption: 
            remaining === 1
                ? `Just 1 node left to finish ${guide.label}! Bring it home!`
                : `${consecutiveCorrect} accurate clicks in a row! You're cruising through ${guide.shortRule}.`,
    };
  }
  
  else if (progressRatio >= 0.5 || (stageOrRound >= 3 && done > 0 )){
    resolved = {
        ...baseProps,
        expression: 'attentive',
        pose: 'teaching',
        motion: 'none',
        mood: 'hint',
        captionTitle:  `Step #${done + 1} of ${total}`,
        caption: `Nice start! Follow ${guide.shortRule} to pick node #${done + 1} next.`,
    };
  }

  else {
    resolved = {
        ...baseProps,
        expression: 'openHappy',
        pose: 'hero',
        motion: 'none',
        mood: 'idle',
        captionTitle: 
            modeType === 'survival'
                ? `Round ${stageOrRound} • ${guide.label}`
                : `Stage ${stageOrRound} • ${guide.label}`,
        caption:
             challenge.hint ??
              `Ready? Click the nodes in ${guide.label} order (${guide.shortRule}). Hit Hint anytime if you want a nudge!`,
    };
  }

  if (isLowTime) {
    return {
        ...resolved,
        expression: 'nervous',
        pose: 'idle',
        motion: 'nervous',
        mood: 'warning',
    };
  }
  return resolved;
}


const ALL_LOCAL_SURVIVAL_POOL: Array<{module: 'trees' | 'linear' | 'graphs'; mode: string}> = [
    {module: 'trees', mode: 'inorder'},
    {module: 'trees', mode: 'preorder'},
    {module: 'trees', mode: 'postorder'},
    {module: 'linear', mode: 'stack'},
    {module: 'linear', mode: 'queue'},
    {module: 'graphs', mode: 'bfs'},
    {module: 'graphs', mode: 'dfs'},
];

let fallbackIdSeq = 0;
let lastLocalSurvivalKey = '';

export function buildLocalChallenge(
  module: DSModule | 'all',
  stage: number,
  mode?: string,
): QuizChallenge {
  fallbackIdSeq += 1;
  let resolvedModule: 'trees' | 'linear' | 'graphs';
  let resolvedMode = mode;

  if (module === 'all') {
    const candidates = ALL_LOCAL_SURVIVAL_POOL.filter(
      (entry) => `${entry.module}:${entry.mode}` !== lastLocalSurvivalKey,
    );
    const picked = candidates[Math.floor(Math.random() * candidates.length)] ?? ALL_LOCAL_SURVIVAL_POOL[0];
    resolvedModule = picked.module;
    resolvedMode = picked.mode;
    lastLocalSurvivalKey = `${picked.module}:${picked.mode}`;
  } else {
    resolvedModule = getCanonicalModuleKey(module);
  }

  if (resolvedModule === 'trees') {
    const op =
      resolvedMode && ['inorder', 'preorder', 'postorder'].includes(resolvedMode)
        ? resolvedMode
        : (['inorder', 'preorder', 'postorder'] as const)[(stage - 1) % 3];

    const base = 20 + ((stage * 7 + fallbackIdSeq * 3) % 35);
    const vRoot = base + 20;
    const vL = base + 8;
    const vR = base + 34;
    const vLL = base + 2;
    const vLR = base + 14;
    const vRL = base + 27;
    const vRR = base + 41;

    const useFive = stage === 1;
    const nodes = useFive
      ? [
          { id: vRoot, value: vRoot, left: vL, right: vR, x: 0.5, y: 0.16 },
          { id: vL, value: vL, left: vLL, right: vLR, x: 0.28, y: 0.52 },
          { id: vR, value: vR, left: null, right: null, x: 0.72, y: 0.52 },
          { id: vLL, value: vLL, left: null, right: null, x: 0.15, y: 0.84 },
          { id: vLR, value: vLR, left: null, right: null, x: 0.41, y: 0.84 },
        ]
      : [
          { id: vRoot, value: vRoot, left: vL, right: vR, x: 0.5, y: 0.14 },
          { id: vL, value: vL, left: vLL, right: vLR, x: 0.28, y: 0.48 },
          { id: vR, value: vR, left: vRL, right: vRR, x: 0.72, y: 0.48 },
          { id: vLL, value: vLL, left: null, right: null, x: 0.14, y: 0.84 },
          { id: vLR, value: vLR, left: null, right: null, x: 0.39, y: 0.84 },
          { id: vRL, value: vRL, left: null, right: null, x: 0.61, y: 0.84 },
          { id: vRR, value: vRR, left: null, right: null, x: 0.86, y: 0.84 },
        ];

    const expectedSequence = useFive
      ? op === 'inorder'
        ? [vLL, vL, vLR, vRoot, vR]
        : op === 'preorder'
          ? [vRoot, vL, vLL, vLR, vR]
          : [vLL, vLR, vL, vR, vRoot]
      : op === 'inorder'
        ? [vLL, vL, vLR, vRoot, vRL, vR, vRR]
        : op === 'preorder'
          ? [vRoot, vL, vLL, vLR, vR, vRL, vRR]
          : [vLL, vLR, vL, vRL, vRR, vR, vRoot];

    const guide = getOperationGuide(op);
    return {
      id: `local-trees-${op}-${stage}-${fallbackIdSeq}`,
      module: 'trees',
      stage,
      title: guide.label,
      prompt: `Click the nodes in ${guide.label} order (${guide.shortRule}).`,
      operation: op,
      expectedSequence,
      timeLimitSeconds: Math.max(20, 36 - stage * 2),
      structure: { nodes, rootId: vRoot } satisfies TreeCanvasData,
      hint: guide.detailedRule,
    };
  }

  if (resolvedModule === 'linear') {
    const op =
      resolvedMode === 'queue' || resolvedMode === 'stack'
        ? resolvedMode
        : stage % 2 === 0
          ? 'queue'
          : 'stack';
    const items = ['A', 'B', 'C', 'D'].slice(0, Math.min(4, 2 + stage));
    const addOp = op === 'stack' ? 'push' : 'enqueue';
    const remOp = op === 'stack' ? 'pop' : 'dequeue';
    const operations = [
      ...items.map((val) => ({ op: addOp, val })),
    ];
    const expected = op === 'stack' ? items[items.length - 1] : items[0];
    const guide = getOperationGuide(op);
    return {
      id: `local-linear-${op}-${stage}-${fallbackIdSeq}`,
      module: 'linear',
      stage,
      title: `${op === 'queue' ? 'Queue' : 'Stack'} Packet Sorter`,
      prompt: `Which element will be removed next by ${remOp}()?`,
      operation: op,
      expectedSequence: [expected],
      timeLimitSeconds: Math.max(18, 30 - stage * 2),
      structure: {
        mode: op,
        items: items.map((v) => ({ id: v, value: v })),
      } satisfies LinearCanvasData,
      operations,
      hint: guide.detailedRule,
    };
  }

  const op =
    resolvedMode === 'dfs' || resolvedMode === 'bfs'
      ? resolvedMode
      : stage % 2 === 0
        ? 'dfs'
        : 'bfs';
  const graph: GraphCanvasData = {
    nodes: [
      { id: 'A', x: 0.5, y: 0.16 },
      { id: 'B', x: 0.24, y: 0.48 },
      { id: 'C', x: 0.76, y: 0.48 },
      { id: 'D', x: 0.2, y: 0.84 },
      { id: 'E', x: 0.68, y: 0.84 },
    ],
    edges: [
      { from: 'A', to: 'B' },
      { from: 'A', to: 'C' },
      { from: 'B', to: 'D' },
      { from: 'B', to: 'E' },
      { from: 'C', to: 'E' },
    ],
    directed: false,
    frontier: [],
    frontierLabel: op === 'bfs' ? 'Queue' : 'Stack',
  };
  const expectedSequence = op === 'bfs' ? ['A', 'B', 'C', 'D', 'E'] : ['A', 'B', 'D', 'E', 'C'];
  const guide = getOperationGuide(op);

  return {
    id: `local-graphs-${op}-${stage}-${fallbackIdSeq}`,
    module: 'graphs',
    stage,
    title: `${op.toUpperCase()} Pathfinder`,
    prompt: `Click the graph nodes in exact ${op.toUpperCase()} visit order starting from 'A'.`,
    operation: op,
    expectedSequence,
    timeLimitSeconds: Math.max(20, 35 - stage * 2),
    structure: graph,
    startNode: 'A',
    hint: guide.detailedRule,
  };
}