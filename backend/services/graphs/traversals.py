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
