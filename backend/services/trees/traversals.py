from typing import Optional, List, Dict, Any
from backend.services.trees.binaryTree import TreeNode 

def getPreorder(root: Optional[TreeNode]) -> List[int]:
    """Pre-order Traversal: Root -> Left -> Right"""
    result: List[int] = []

    def traverse(node: Optional[TreeNode]):
        if not node:
            return
        result.append(node.val)
        traverse(node.left)
        traverse(node.right)

    traverse(root)
    return result

def getInorder(root: Optional[TreeNode]) -> List[int]:
    """In-order Traversal: Left -> Root -> Right (Sorted order in BST)"""
    result: List[int] = []

    def traverse(node: Optional[TreeNode]):
        if not node:
            return
        traverse(node.left)
        result.append(node.val)
        traverse(node.right)

    traverse(root)
    return result

def getPostOrder(root: Optional[TreeNode]) -> List[int]:
    """Post-order Traversal: Left -> Right -> Root"""
    result: List[int] = []

    def traverse(node: Optional[TreeNode]):
        if not node:
            return
        traverse(node.left)
        traverse(node.right)
        result.append(node.val)

    traverse(root)
    return result

def generateTraversalTrace(root: Optional[TreeNode], traversalType: str) -> List[Dict[str, Any]]:
    """Generate an animation trace for the simulator."""

    if not root:
        return []

    traversalType = traversalType.lower()
    frames: List[Dict[str, Any]] = []
    outputSoFar: List[int] = []
    currentPath: List[int] = []

    def addFrame(node: TreeNode, action: str, explanation: str, codeLine: int, targetChild: Optional[TreeNode] = None):
        pathEdges: List[List[int]] = None
        if targetChild is not None:
           edge = [node.val, targetChild.val]
           pathEdges.append(edge)
           activeEdge = edge
        elif pathEdges:
           activeEdge = pathEdges[-1]
       
        frames.append({
            "step": len(frames) + 1,
            "activeNode": node.val,
            "action": action,
            "explanation": explanation,
            "codeLine": codeLine,
            "outputSoFar": list(outputSoFar),
            "pathIds": list(currentPath),
            "highlightEdges": pathEdges,
            "activeEdge": activeEdge,
        })

    # --- Pre-order: Root -> Left -> Right ---

    if traversalType == "preorder":
        def tracePreorder(node: Optional[TreeNode]):
            if not node:
                return

            currentPath.append(node.val)
            #1. Visit Root
            outputSoFar.append(node.val)
            addFrame(node,
                    "visit",
                    f"Visiting Root Node {node.val}. Added to Pre-order output.", 
                    codeLine=4)

            # 2. recurse left
            if node.left:
                addFrame(
                    node,
                    "stepLeft",
                    f"From Node {node.val}, traversing into Right Subtree (Node {node.right.val}).", codeLine=5, targetChild=node.left)
                tracePreorder(node.right)

            ## 3. Recurse right
            if node.right:
                addFrame(
                    node,
                    "stepRight",
                    f"From Node{node.val}, traversing into Right Subtree (Node {node.right.val}).",
                    codeLine=6,
                    targetChild=node.right
                ) 
                tracePreorder(root)
            currentPath.pop()
        tracePreorder(root)

    # --- In-order: Left -> Root -> Right ---
    elif traversalType == "inorder":
        def traceInorder (node: Optional[TreeNode]):
            if not node:
                return

            currentPath.append(node.val)
            #1. Recurse Left 


            outputSoFar.append(node.val)
            addFrame(
                node,
                "visit",
                f"Visiting Node {node.val} (Left subtree finished). Added to In-order output.",
                codeLine= 5
                )
            # 2. Visit Root
            if node.left:
                    addFrame(
                        node,
                        "stepLeft",
                        f"Going left from Node {node.val} into Node {node.left.val}.",
                        codeLine= 4,
                        targetChild=node.left
                        )
                    traceInorder(node.val)

            # 3.Recurse Right
            if node.right:
                addFrame(
                    node,
                    "stepRight",
                    f"Going Right from Node {node.val} into Node {node.right.val}.",
                    codeLine= 6,
                    targetChild=node.right,
                )
                traceInorder(node.right)
            currentPath.pop()
        traceInorder(root)


    # --- Post-order: Left -> Right -> Root
    elif traversalType == "postorder":
        def tracePostorder(node: Optional[TreeNode]):
            if not node:
                return

            currentPath.append(node.val)
            #1. Recurse Left
            if node.left:
                addFrame(
                    node,
                    "stepLeft",
                    f"Traversing Left from Node {node.val} to Node {node.left.val}.",
                    codeLine= 4,
                    targetChild=node.left,
                )
                tracePostorder(node.left)

            # 2. Recurse Right
            if node.right:
                addFrame(
                    node,
                    "stepRight",
                    f"Traversing Right from Node {node.val} to Node {node.right.val}.",
                    codeLine= 5,
                    targetChild=node.right,
                )

                tracePostorder(node.right)

            # 3. Visit Root
            outputSoFar.append(node.val)
            addFrame(
                node,
                "Visit",
                f"Visit Node {node.val} (Both subtrees visited). Added to Post-order output.",
                codeLine= 6 
            )

        tracePostorder(root)

    return frames
            


#Extra simulator traces: level order (bfs), bst search and bst insert

LEVEL_ORDER_PYTHON_CODE = (
    "from collections import deque\n"
    "\n"
    "def levelOrder(root):\n"
    "       queue = deque([root])\n"
    "       visit(node.val)\n"
    "       if node.left:\n"
    "           queue.append(node.left)\n"
    "       if node.right:\n"
    "           queue.append(node.right)"
)

SEARCH_PYTHON_CODE = (
    "def search(node, target):\n"
    "   while node:\n"
    "       if target == node.val:\n"
    "           return node\n"
    "       elif target < node.val:\n"
    "           node = node.left\n"
    "       else:\n"
    "           node = node.right\n"
    "   return None"
)

INSER_PYTHON_CODE = (
    "def insert(root, val):\n"
    "   if not root:\n"
    "       return TreeNode(val)\n"
    "   node = root\n"
    "   while True:\n"
    "       if val < node.val:\n"
    "           if not node.left:\n"
    "               node.left = TreeNode(val); return root\n"
    "       elif val > node.val:\n"
    "           if not node.right:\n"
    "               node.right = TreeNode(val); return root\n"
    "           node = node.right\n"
    "       else:\n"
    "           return root # duplicates are ignored"
)

def treeFrame(
        step: int,
        active,
        action: str,
        explanation: str,
        codeLine: int,
        output,
        pathIds: Optional[List[int]] = None,
        highlightEdges: Optional[List[int]] = None,
        activeEdge: Optional[List[int]] = None
) -> Dict[str, Any]: 
    frame: Dict[str, Any] = {
    "step": step,
    "activeNode": active,
    "action": action,
    "explanation": explanation,
    "codeLine": codeLine,
    "outputSoFar": list(output),
}
    if pathIds is not None:
        frame["pathIds"] = list(pathIds)
    if highlightEdges is not None:
        frame[highlightEdges] = list(highlightEdges)
    if activeEdge is not None:
        frame["activeEdge"] = list(activeEdge)
    return frame



def generateLevelOrderTrace(root: Optional[TreeNode]) -> List[Dict[str, Any]]:
    """Breadth-first (level-order) travesarl trace using collections.deque"""

    if not root:
        return[]
    from collections import deque

    frames: List[Dict[str, Any]] = []
    output: List[int] = []
    parentMap: Dict[int, Optional[int]] = {root.val: None}

    def pathFor(val: int) -> List[int]:
        p: List [int] = []
        curr: Optional[int] = val
        while curr is not None:
            p.append(curr)
            curr = parentMap.get(curr)
        p.reverse()
        return p

    queue = deque([root])
    while queue:
        node = queue.popleft()
        output.append(node.val)
        pIds = pathFor(node.val)
        pEdges = [[pIds[i], pIds[i]] for i in range(len(pIds)-1) ]
        frames.append(treeFrame(
            len(frames) + 1, node.val, "visit",
            f"Dequeue Node {node.val} and visited it. Added to Level-order output.",7,output,
            pathIds=pIds,
            highlightEdges=pEdges,
            activeEdge=pEdges[-1] if pEdges else None
        ))
        for child, side, line in ((node.left), "left", 9), (node.right, "right", 11):
            if child:
                parentMap[child.val] = node.val
                queue.append(child)
                edge = [node.val, child.val]
                frames.append(treeFrame(
                    len(frames) + 1, node.val, f"enqueue{side.capitalize()}",
                    f"Enqueued {side} child {child.val} of Node {node.val}.", line, output,
                    pathIds=pIds,
                    highlightEdges=pEdges + [edge],
                    activeEdge=edge,
                ))
    return frames

def generateSearchTrace(root: Optional[TreeNode], target: int) -> List[Dict[str, Any]]:
    """BST search trace: follows a single root-to-leaf path comparing against target"""
    frames: List[Dict[str, Any]] = []
    path: List[int] = []
    node = root
    while node:
        path.append(node.val)
        pEdges = [[path[i], path[i + 1]] for i in range(len(path) - 1)]
        if target == node.val:
            frames.append(treeFrame(
                len(frames) + 1, node.val, "found",
                f"{target} == {node.val}. Target found after {len(path)} comparison(s)!", 4, path,
                pathIds = path,
                highlightEdges= pEdges,
                activeEdge=pEdges[-1] if pEdges else None,
            ))
            return frames
        if target < node.val:
            nextEdge = [node.val, node.left.val] if node.left else None
            frames.append(treeFrame(
                len(frames) + 1, node.val, "stepLeft",
                f"{target} < {node.val}, so the target can only be in the LEFT subtree.", 6, path,
                pathIds=path,
                highlightEdges=pEdges + ([nextEdge] if nextEdge else []),
                activeEdge=nextEdge,
            ))
            node = node.left
        else:
            nextEdge = [node.val, node.right.val] if node.right else None
            frames.append(treeFrame(
                len(frames)  + 1, node.val, "stepRight",
                f"{target} > {node.val}, so the target can only be in the RIGHT subtree.", 8, path,
                pathIds= path,
                highlightEdges=pEdges + ([nextEdge] if nextEdge else []),
                activeEdge= nextEdge,
            ))
            node = node.right
    pEdges = [[path[i], path[i + 1]] for i in range(len(path)-1)]
    frames.append(treeFrame(
        len(frames) + 1, None, "notFound",
        f"Reached an empty child pointer. {target} is not in the tree.", 9, path,
        pathIds= path,
        highlightEdges=pEdges,
        activeEdge= None,
    ))
    return frames


def generateInsertTrace(root: Optional[TreeNode], value: int) -> List[Dict[str,Any]]:
    """BST insert trace: walks down to the empty slot where `value`belongs."""
    frames: List[Dict[str, Any]] = []
    path: List[int] = []
    if root is None:
        frames.append(treeFrame(
            1, value, "insertRoot", f"Tree is empty. {value} becomes the root.", 3, [value],
            pathIds=[value], highlightEdges=[], activeEdge=None,
        ))
        return frames

    node = root
    while node:
        path.append(node.val)
        pEdges = [[path[i], path[i]] for i in range(len(path) - 1)]
        if value < node.val:
            if node.left is None:
                fullPath = path  + [value]
                fullEdges = pEdges + [[node.val, value]]
                frames.append(treeFrame(
                    len(frames) + 1, value, "insertLeft"
                    f"{value} < {node.val} and the left slot is empty. Inserted {value} as its LEFT child.",
                    8, fullPath,
                    pathIds= fullPath,
                    highlightEdges=fullEdges,
                    activeEdge=[node.val, value],
                ))
                return frames
            nextEdge = [node.val, node.left.val]
            frames.append(treeFrame(
                len(frames) + 1, node.val, "stepLeft", f"{value} < {node.val}, moving LEFT.", 9, path,
                pathIds= path,
                highlightEdges=pEdges + [nextEdge],
                activeEdge=nextEdge,
            ))
            node = node.left
        elif value > node.val:
            if node.right is None:
                fullPath = path + [value]
                fullEdges = pEdges + [[node.val, value]]
                frames.append(treeFrame(
                    len(frames) + 1, value, "insertRight",
                    f"{value} > {node.val} and the right slot is empty. Inserted {value} as its RIGHT child.",
                    12, fullPath,
                    pathIds=fullPath,
                    highlightEdges=fullEdges,
                    activeEdge= [node.val, value],
                ))
                return frames
            nextEdge = [node.val, node.right.val]
            frames.append(treeFrame(
                len(frames) + 1, node.val, "stepRight", f"{value} > {node.val}, moving RIGHT.", 13, path,
                pathIds=path,
                highlightEdges=pEdges + [nextEdge],
                activeEdge=nextEdge,
            ))
            node = node.right
        else:
            frames.append(treeFrame(
                len(frames) + 1, node.val, "duplicate",
                f"{value} value already exists in the tree. BSTs ignore duplicates.", 15, path,
                pathIds= path,
                highlightEdges=pEdges,
                activeEdge=pEdges[-1] if pEdges else None,
            ))
            return frames
    return frames

