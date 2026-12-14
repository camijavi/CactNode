"""Scripted interactive tutorials and unitmed micro-checkpoints for all 3 Data structures modules."""

from typing import Any, Dict, List


TUTORIALS: Dict[str, List[Dict[str, Any]]] = {
    "trees": [
        {
            "step": 1,
            "title": "Anatomy of a Binayr Search Tree",
            "cactnodeScript": (
                "Welcome! In a Binary Search Tree (BST), every node's left child is smaller"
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
        
    ]
}