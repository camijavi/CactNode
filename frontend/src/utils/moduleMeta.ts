import type { DSModule } from "../types/ds";

export interface ModuleInfo {
    module: DSModule;
    slug: string;
    title: string;
    shortTitle: string;
    description: string;
    operations: Array<{value: string; label: string; needsTarget?: boolean; needsStart?: boolean}>;
    defaultValues: Array<number | string>; 
}

export const MODULE_LIST: ModuleInfo[] = [
    {
        module: 'trees',
        slug: 'trees',
        title: 'Binary Search Trees',
        shortTitle: 'Trees',
        description: 'Traversals (In-Order, Pre-Order, Level-Order), insertation, and search.',
        operations: [
            {value: 'inorder', label: 'In-Order Traversal'},
            {value: 'preorder', label: 'Pre-Order Traversal'},
            {value: 'postorder', label: 'Post-Order Traversal'},
            {value: 'bsf', label: 'Level-Order (BFS)'},
            {value: 'search', label: 'BST Search', needsTarget: true},
            {value: 'insert', label: 'BST Insert', needsTarget: true}
        ],
        defaultValues: [15, 8, 23, 4, 12, 19, 30],
    },
    {
        module: 'linear',
        slug: 'linear',
        title: 'Stacks & Queues',
        shortTitle: 'Linear',
        description: 'LIFO Stacks and FIFO Queues with O(1) push, pop, enqueue, and dequeue traces.',
        operations: [
            {value: 'stack', label: 'Stack (LIFO)'},
            {value: 'queue', label: 'Queue (FIFO)'},
        ],
        defaultValues: ['A', 'B', 'C', 'pop', 'D'],
    },
    {
        module: 'graphs',
        slug: 'graphs',
        title: 'Graphs',
        shortTitle: 'Graphs',
        description: 'Breadth-Frist Search (deque) and Depth-First Search (stack) with cycle handling.',
        operations: [
            {value: 'bfs', label: 'BFS Traversal', needsStart: true},
            {value: 'dfs', label: 'DFS Traversal', needsStart: true},
        ],
        defaultValues: ['A', 'B', 'C',  'D', 'E'],
    },
];

export function resolveModule(param?: string): ModuleInfo {
    if(!param) return MODULE_LIST[0];
    const normalized = param.toLocaleLowerCase();
    return(
        MODULE_LIST.find(
            (item) => item.slug === normalized || item.module === normalized,
        ) ?? MODULE_LIST[0]
    )
}