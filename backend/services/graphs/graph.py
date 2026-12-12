"""Graph representation using Python adjacency lists and normalized (x, y) coordinates"""

import math
import random
from typing import Dict, List, Optional, Tuple

class Graph:
    """Undirected or directed graph backed by an adjacency list with normalized coordinates."""

    def __init__(self, adjacency: Optional[Dict[str, List[str]]] = None, positions: Optional[Dict[str, Tuple[float, float]]] = None, directed: bool = False) -> None:
        self.adjacency: Dict[str, List[str]] = {
            k: list(v) for k, v in (adjacency or {}).items()
        }
        self.positions: Dict[str, Tuple[float, float]] = dict(positions or {})
        self.directed = directed
        if self.adjacency and not self.positions:
            self.assignCircularLayout()

    def assignCircularLayout(self) -> None:
        """Assign non-overlapping norrmalized (x, y) coordinates in [0.12, 0.88]"""
        nodes = list(self.adjacency.keys())
        n = len(nodes)
        if n == 1:
            self.positions[nodes[0]] = (0.5, 0.5)
            return
        cx, cy, r = 0.5, 0.5, 0.36
        for i, nodeId in enumerate(nodes):
            angle = (2*math.pi * i /n) - (math.pi / 2)
            x = round(cx + r * math.cos(angle), 4)
            y = round(cy + r * math.sin(angle), 4)
            self.positions[nodeId] = (x,y)

    def toDict(self) ->Dict[str, object]:
        """Serialize graph to JSON-friendly nodes, edges and adjancey list"""
        nodes = [
            {
                "id": nodeId,
                "x": self.positions.get(nodeId, (0.5, 0.5))[0],
                "y": self.positions.get(nodeId, (0.5, 0.5))[1],
            }
            for nodeId in self.adjacency
        ]

        seenEdges = set()
        edges = []
        for src, neighbors in self.adjacency.items():
            for dst in neighbors:
                key = (src, dst) if self.directed else tuple(sorted((src, dst)))
                if key not in seenEdges:
                    seenEdges.add(key)
                    edges.append({"source": src, "target": dst})
        return {
            "directed": self.directed,
            "nodes": nodes,
            "edges": edges,
            "adjacency": self.adjacency,
        }