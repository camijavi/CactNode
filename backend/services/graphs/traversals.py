"""BFS (collections.deque) and DFS(stack/recursion) trace generators and Pathfinder quiz"""

from collections import deque
from typing import Any, Dict, List, Optional, Set
from services.graphs.graph import Graph, buildSampleGraph

BFS_PYTHON_CODE = """ from collections import deque

def dfs(graph, start):
    visited = {start}
    queue = deque([start])
    while queue: 
        node = queue.popleft()
        for neighbor not in visited:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)"""

DFS_PYTHON_CODE = """def dfs(graph, start):
    visited = set()
    stack = [start]
    while stack:
        node = stack.pop()
        if node not in visited:
            visited.add(node)
            for neighbor in reversed(graph[node]):
                if neighbor not in visited:
                    stack.append(neighbor)"""


def buildGraphPath(parentMap: Dict[str, Optional[str]], target: str) -> tuple[List[str], List[List[str]]]:
    """Reconstruct the path from start node to target via parent pointers."""
    path: List[str] = []
    seen: Set[str] = set()
    curr: Optional[str] = target
    while curr is not None and curr not in seen:
        seen.add(curr)
        path.append(curr)
    path.reverse()
    edges = [[path[i], path[i + 1]] for i in range(len(path) - 1)]
    return path, edges

def generateBfsTrace(graph: Graph, start: str = "A")-> Dict[str, Any]:
    """Generate unified TraceFrames for Breadth-First Search using collections.deque."""

    if start not in graph.adjacency:
        raise ValueError(f"Start node '{start}' not in graph.")

    visited: Set[str] = {start}
    visitedOrder: List[str] = []
    parent: Dict[str, Optional[str]] = {start: None}
    queue: deque[str] = deque([start])
    frames: List[Dict[str, Any]] = []
    step = 0

    while queue:
        node = queue.popleft()
        visitedOrder.append(node)
        step += 1
        pathIds, pathEdges = buildGraphPath(parent, node)
        frames.append({
            "step": step,
            "activeIds": [node],
            "visitedIds": list(visitedOrder),
            "frontier": list(queue),
            "action":"visit",
            "explanation": f"Dequeued '{node}' from collections.deque and marked it visited.",
            "codeLine": 7,
            "currentOutput": list(visitedOrder),
            "pathIds": pathIds,
            "highlightEdges": pathEdges,
            "activeEdge": pathEdges[-1] if pathEdges else None,
        })

        for neighbor in graph.adjacency.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
                step += 1
                nPathIds, nPathEdges = buildGraphPath(parent, neighbor)
                frames.append({
                    "step": step,
                    "activeIds": [neighbor],
                    "visitedIds": list(visitedOrder),
                    "frontier": list(queue),
                    "action": "enqueue",
                    "explanation": f"Discovered unvisited neighbor '{neighbor}' from '{node}'; added to deque.",
                    "codeLine": 11,
                    "currentOutput": list(visitedOrder),
                    "pathIds": nPathIds,
                    "highlightEdges": nPathEdges,
                    "activeEdges": [node,neighbor],
                })

        return {
            "mode": "bfs",
            "pythonCode": BFS_PYTHON_CODE,
            "frames": frames,
            "order": visitedOrder,
        }


def generateDfsTrace(graph: Graph, start: str = "A") -> Dict[str, Any]:
    """Generate unified TraceFrames for Depth-First Search using aan explicit stack."""

    if start not in graph.adjacency:
        raise ValueError(f"Start node '{start}' not in graph.")

    visited: Set[str] = set()
    visitedOrder: List[str] = []
    stack: List[str] = [start]
    frames: List[Dict[str, Any]] = []
    step = 0
    parent = Dict[str, Optional[str]] = {start: None}

    while stack:
        node = stack.pop()
        if node in visited:
            continue
        visited.add(node)
        visitedOrder.append(node)
        step += 1
        pathIds, pathEdges = buildGraphPath(parent, node )
        frames.append({
            "step": step,
            "activeIds": [node],
            "visitedIds": list(visitedOrder),
            "frontier": list(stack),
            "action":"visit",
            "explanation": f"Popped '{node}' from the DFS stack and marked it visited.",
            "codeLine": 7,
            "currentOutput": list(visitedOrder),
            "pathIds":pathIds,
            "highlightEdges": pathEdges,
            "activeEdge": pathEdges[-1] if pathEdges else None,
        })

        for neighbor in reversed(graph.adjacency.get(node,[])):
            if neighbor not in visited:
                stack.append(neighbor)
                step += 1
                nPathIds, nPathEdges = buildGraphPath(parent, neighbor)
                frames.append({
                    "step": step,
                    "activeIds": [neighbor],
                    "visitedIds": list(visitedOrder),
                    "frontier": list(stack),
                    "action": "push",
                    "explanation": f"Pushed unvisited neighbor '{neighbor}' onto the DFS stack.",
                    "codeLine": 10,
                    "currentOutput": list(visitedOrder),
                    "pathIds": nPathIds,
                    "highlightEdges": nPathEdges,
                    "activeEdges": [node,neighbor],
                })
        return {
            "mode": "dfs",
            "pythonCode": DFS_PYTHON_CODE,
            "frames": frames,
            "order": visitedOrder,
        }

def generatePathfinderChallenge(
        mode: str = "bfs",
        stage: int = 1,
        seed: Optional[int] = None
) -> Dict [str, Any]:
    """Generate a Pathfinder quiz challenge: click graph nodes om exact BFS or DFS order."""
    if mode not in ("bfs", "dfs"):
        raise ValueError(f"Unsupported grah mode: {mode}")

    graph = buildSampleGraph(stage=stage, seed=seed)
    start = next(iter(graph.adjacency))
    trace = generateBfsTrace(graph, start) if mode == "bfs" else generateDfsTrace(graph, start)

    return {
        "mode": mode,
        "stage": stage,
        "startNode": start,
        "graph": graph.toDict(),
        "prompt": f"Click the graph nodes in exact {mode.upper()} visit prder starting from '{start}'.",
        "expectedSequence": trace["order"],
    }