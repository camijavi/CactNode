"""Scripted interactive tutorials and unitmed micro-checkpoints for all 3 Data structures modules."""

from typing import Any, Dict, List


TUTORIALS: Dict[str, List[Dict[str, Any]]] = {
    "trees": [
        {
            "step": 1,
            "title": "Anatomy of a Binary Search Tree",
            "cactnodeScript": (
                "Welcome! In a Binary Search Tree, every node's left child is smaller"
                "and its right child is larger. Click the root node (10) to begin."
            ),
            "pythonCode": (
                "class TreeNode:\n"
                "   def __init__(self, val):\n"
                "       self.val = val\n"
                "       self.left = None\n"
                "       self.right = None"
            ),
            "highlightLine": 3,
            "visualState": {
                "nodes": [
                    {"id":"10", "val": 10, "x":0.5, "y":0.2},
                    {"id":"5", "val": 5, "x":0.28, "y":0.65},
                    {"id":"15", "val": 10, "x":0.72, "y":0.65},
                ],
                "edges": [
                    {"source": "10", "target": "5"},
                    {"source": "10", "target": "15"},
                ],
                "activeIds":["10"],
            },
            "expectedClickId": "10",
        },
        {
            "step": 2,
            "title": "In-Order Traversal (Left -> Root -> Right)",
            "cactnodeScript": (
                "In-Order traversal visits the left subtree first, then the root, then the right."
                "Which node is visited FIRST in In-Order? Click it!"
            ),
            "pythonCode": (
                "   def inorder(node):\n"
                "       if not node: return\n"
                "       inorder(node.left)\n"
                "       visit(node.val)\n"
                "       inorder(node.right)"
            ),
            "highlightLine": 3,
            "visualState": {
                "nodes": [
                    {"id":"10", "val": 10, "x":0.5, "y":0.2},
                    {"id":"5", "val": 5, "x":0.28, "y":0.65},
                    {"id":"15", "val": 10, "x":0.72, "y":0.65},
                ],
                "edges": [
                    {"source": "10", "target": "5"},
                    {"source": "10", "target": "15"},
                ],
                "activeIds":["5"],
            },
            "expectedClickId": "5",
        },
        {
            "step": 3,
            "title": "Pre-Order vs. Post-Order",
            "cactnodeScript": (
                "Pre-Order visits Root first (great for copying trees), while Post-Order visits Root last"
                "(great for deleting trees). you're readt for the Simulator!"
            ),
            "pythonCode": (
                "   def preorder(node):\n"
                "       if not node: return\n"
                "       visit(node.val)\n"
                "       preorder(node.left)\n"
                "       preorder(node.right)"
            ),
            "highlightLine": 3,
            "visualState": {
                "nodes": [
                    {"id":"10", "val": 10, "x":0.5, "y":0.2},
                    {"id":"5", "val": 5, "x":0.28, "y":0.65},
                    {"id":"15", "val": 10, "x":0.72, "y":0.65},
                ],
                "edges": [
                    {"source": "10", "target": "5"},
                    {"source": "10", "target": "15"},
                ],
                "activeIds":["10","5", "15"],
            },
            "expectedClickId": None,
        }
    ],
    "linear": [
        {
            "step": 1,
            "title": "Stacks: Last-In, First-Out (LIFO)",
            "cactnodeScript": (
                "A Python list makes a great Stack: append() pushes to the top and pop() removes from the top in 0(1)."
                "Click the element that pop() will remove next!"
            ),
            "pythonCode": (
                "stack = ['A', 'B','C']\n"
                "top = stack.pop()   #Removes'C' in 0(1)"
            ),
            "highlightLine": 2,
            "visualState": {
                "mode": "stack",
                "elements": ["A", "B","C"],
                "activeIds": ["C"],
            },
            "expectedClickId": "C",
        },
        {
            "step": 2,
            "title": "Queues: First-In, First-Out (FIFO)",
            "cactnodeScript": (
                "Using list.pop(0) shifts every element in 0(n) time. Instead, collections.deque.popleft()"
                "remvoes from the front in 0(1)! Click the element popleft() removes."
            ),
            "pythonCode": (
                "from collections import deque\n"
                "queue = deque(['A', 'B', 'C'])\n"
                "front = queue.popleft()    #Remvoes 'A' in 0(1)"
            ),
            "highlightLine": 3,
            "visualState": {
                "mode": "queue",
                "elements": ["A", "B","C"],
                "activeIds": ["A"],
            },
            "expectedClickId": "A",
        },
    ],
    "graphs": [
        {
            "step": 1,
            "title": "Adjacency Lists & Cycles",
            "cactnodeScript": (
                "Graphs connect nodes with edges and can contain cycles! We track a visited set"
                "so we never loop forever. Click start node 'A' to inspect its neighbors."
            ),
            "pythonCode": (
                "graph={\n"
                "   'A': ['B', 'C'],\n"
                "   'B': ['A', 'C'],\n"
                "   'C': ['A', 'B'],\n"
                "}"
            ),
            "highlightLine": 2,
            "visualState": {
                "nodes": [
                    {"id":"A", "x":0.5, "y":0.18},
                    {"id":"B", "x":0.25, "y":0.72},
                    {"id":"C", "x":0.75, "y":0.72},
                ],
                "edges": [
                    {"source": "A", "target": "B"},
                    {"source": "A", "target": "C"},
                    {"source": "B", "target": "C"},
                ],
                "activeIds": ["A"]
            },
            "expectedClickId": "A",
        },
        {
            "step": 2,
            "title": "BFS (Queue) vs. DFS (Stack)",
            "cactnodeScript": (
                "BFS uses collections.deque to explore level-by-level, while DFS uses a stack/recursion "
                "to dive deep first. You're ready to trace both!"
            ),
            "pythonCode": (
                "queue = deque(['A'])\n"
                "visited = {'A'}"
            ),
            "highlightLine": 1,
            "visualState": {
                "nodes": [
                    {"id":"10", "val": 10, "x":0.5, "y":0.2},
                    {"id":"5", "val": 5, "x":0.28, "y":0.65},
                    {"id":"15", "val": 10, "x":0.72, "y":0.65},
                ],
                "edges": [
                    {"source": "A", "target": "B"},
                    {"source": "A", "target": "C"},
                    {"source": "B", "target": "C"},
                ],
                "activeIds": ["A","B","C"]
            },
            "expectedClickId": None,
        }
    ]
}


def getTutorials(module: str) -> List[Dict[str, Any]]:
    """Return ordered interactive tutoriaals steps for a data structure module"""
    if module not in TUTORIALS:
        raise ValueError(f"Unsupported tutoriaal module: {module}")
    return TUTORIALS[module]