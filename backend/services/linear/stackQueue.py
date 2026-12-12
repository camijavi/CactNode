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

