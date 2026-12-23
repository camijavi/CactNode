"""Linear data structures (Stack & Queue) with unified TraceFrame generators and Package """

from collections import deque
import random
from typing import Any, Dict, List, Optional

STACK_PYTHON_CODE = """stack []
for op, val in operations:
    if op == "push":
        stack.append(val)  # 0(1) amortized
    elif op == "pop" and stack:
        removed = stack.pop() # 0(1) LIFO"""  # LIFO = LAST IN, FIRST OUT like a YT playlist

QUEUE_PYTHON_CODE = """from collections import deque

queue = deque()
for op, val in operations:
    if op == "enqueue":
        queue.append(val)       # 0(1)
    elif op == "dequeue" and queue:
        removed = queue.popleft()   # 0(1) FIFO """# LIFO = FIRST IN, FIRST OUT, like a normal supermarket line

def defaultOperations(mode: str) -> List [Dict[str, Any]]:
    if mode == "stack":
        return [
            {"op": "push", "val": "A"},
            {"op": "push", "val": "B"},
            {"op": "push", "val": "C"},
            {"op": "pop", "val": None},
            {"op": "push", "val": "D"},
            {"op": "pop", "val": None},
        ]
    return [
        {"op": "push", "val": "A"},
        {"op": "push", "val": "B"},
        {"op": "push", "val": "C"},
        {"op": "pop", "val": None},
        {"op": "push", "val": "D"},
        {"op": "pop", "val": None},
    ]


def generateLinearTrace(mode: str = "stack", operations: Optional[List[Dict[str, Any]]] = None) -> Dict[str, Any]:
    """Simulate Stack (LIFO) or Queue (FIFO) operations and emit unified TraceFrames."""

    if mode not in ("stack", "queue"):
        raise ValueError(f"Unsopported lienar mode: {mode}")

    ops = operations if operations is not None else defaultOperations(mode)
    frames: List[Dict[str, Any]] = []
    removedItems: List [str] = []

    if mode == "stack":
        container: List[str] = []
        for idx, item in enumerate(ops, start=1):
            op = item.get("op")
            val = item.get("val")
            if op == "push" and val is not None:
                valStr = str(val)
                container.append(valStr)
                frames.append({
                    "step": idx,
                    "activeIds": [valStr],
                    "visitedIds": list(removedItems),
                    "frontier": list(container),
                    "action": "push",
                    "explanation": f"Pushing '{valStr}' onto the top of the Python list stack in 0(1) time.",
                    "codeLine": 4,
                    "currentOutput": list(removedItems),
                })
            elif op == "pop":
                if container:
                    popped = container.pop()
                    removedItems.append(popped)
                    frames.append({
                        "step": idx,
                        "activeIds": [popped],
                        "visitedIds": list(removedItems),
                        "frontier": list(container),
                        "action": "pop",
                        "explanation": f"Popping '{popped}' from the top of the stack (LIFO) in 0(1) time.",
                        "codeLine": 6,
                        "currentOutput": list(removedItems),
                    })
                else:
                    frames.append({
                        "step": idx,
                        "activeIds": [],
                        "visitedIds": list(removedItems),
                        "frontier": [],
                        "action": "pop_empty",
                        "explanation": "Stack is empty; pop() is skipped.",
                        "codeLine": 5,
                        "currentOutput": list(removedItems),
                    })
        return {
            "mode": "stack",
            "pythonCode": STACK_PYTHON_CODE,
            "frames": frames,
            "finalState": list(container)
        }

    #Queue mode (collections.deque)
    q: deque[str] = deque()
    for idx, item in enumerate(ops, start=1):
        op = item.get("op")
        val = item.get("val")
        if op == "enqueue" and val is not None:
            valStr = str(val)
            q.append(valStr)
            frames.append({
                "step": idx,
                "activeIds": [valStr],
                "visitedIds": list(removedItems),
                "frontier": list(q),
                "action": "enqueue",
                "explanation": f"Appending '{valStr}' to the right of collections.deque in 0(1) time.",
                "codeLine": 6,
                "currentOutput": list(removedItems),
            })
        elif op == "dequeue":
            if q:
                popped = q.popleft()
                removedItems.append(popped)
                frames.append({
                    "step": idx,
                    "activeIds": [popped],
                    "visitedIds": list(removedItems),
                    "frontier": list(q),
                    "action": "dequeue",
                    "explanation": f"Popping '{valStr}' from the left of collections.deque (FIFO) in 0(1) time.",
                    "codeLine": 8,
                    "currentOutput": list(removedItems),
                })
            else:
                frames.append({
                    "step": idx,
                    "activeIds": [],
                    "visitedIds": list(removedItems),
                    "frontier": [],
                    "action": "dequeue_empty",
                    "explanation": "Queue is empty, popleft() is skipped.",
                    "codeLine": 7,
                    "currentOutput": list(removedItems),
                })

    return{
        "mode": "queue",
        "pythonCode": QUEUE_PYTHON_CODE,
        "frames": frames,
        "finalState": list(q),
    }

def generatePacketSorterChallenge(mode: str = "stack", stage: int = 1, seed: Optional[int] = None) -> Dict [str, Any]:
    """generate a packet sorter quiz challenge: predict which element is removed next."""
    if mode not in ("stack", "queue"):
        raise ValueError(f"Unsupported linear mode: {mode}")

    rng = random.Random(seed)
    numOps = min(4 + stage * 2, 12)
    labels = [chr(65 + i) for i in range(26)]
    nextLabelIdx = 0

    container: deque[str] = deque()
    operations: List[Dict[str, Any]] = []

    addOp = "push" if mode == "stack" else "enqueue"
    remOp = "pop" if mode == "stack" else "dequeue"

    #Ensure at least 2 items remain in the container at the end
    for i in range(numOps):
        if len(container) <= 1 or (i < 2) or rng.random() < 0.68:
            val = labels[nextLabelIdx % len(labels)]
            nextLabelIdx += 1
            container.append(val)
            operations.append({"op": addOp, "val": None})
        else:
            if mode == "stack":
                container.pop()
            else:
                container.popleft()
            operations.append({"op": remOp, "val": None})

    expectedNext = container[-1] if mode == "stack" else container[0]
    return {
        "mode": mode,
        "stage": stage,
        "operations": operations,
        "currentElements": list(container),
        "prompt":(
            + ",".join(f"{o['op']}({o['val']})" if o ["val"] is not None else f"{o['op']}()" for o in operations)
            + f"Which element will be removed next by {remOp} ()?"
        ),
        "expectedSequence": [expectedNext],
    }