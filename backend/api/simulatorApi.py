from flask import Blueprint, jsonify, request
from backend.services.trees.binaryTree import BinarySearchTree
from backend.services.trees.traversals import generateTraversalTrace
from backend.services.difficultyEngine import generateTreeByCount
from backend.services.linear.stackQueue import generatePacketSorterChallenge, generateLinearTrace
from backend.services.graphs.graph import Graph, buildSampleGraph
from backend.services.graphs.traversals import generatePathfinderChallenge, generateBfsTrace, generateDfsTrace
from backend.services.trees.traversals import (
    INSER_PYTHON_CODE,
    LEVEL_ORDER_PYTHON_CODE,
    SEARCH_PYTHON_CODE,
    generateInsertTrace,
    generateLevelOrderTrace,
    generateSearchTrace,
    generateTraversalTrace

)

simulatorBp = Blueprint("simulator", __name__)

VALID_MODULES = {"trees", "linear", "graphs"}

TREE_PYTHON_CODE = {
    "preorder": (
        "def preorder(node):\n"
        "       if not node:\n"
        "           return\n"
        "       visit(node.val)\n"
        "       preorder(node.left)\n"
        "       preorder(node.right)\n"
    ),
    "inorder": (
        "def inorder(node):\n"
        "       if not node:\n"
        "           return\n"
        "       inorder(node.left)\n"
        "       visit(node.val)\n"
        "       inorder(node.right)"
    ),
    "postorder": (
        "def postorder(node):\n"
        "       if not node:\n"
        "           return\n"
        "       postorder(node.left)\n"
        "       postorder(node.right)\n"
        "       visit(node.val)"
    )
}



TREE_OPERATIONS = {"preorder", "inorder", "postorder", "bfs", "search", "insert"}
LINEAR_REMOVE_TOKENS = {"pop", "dequeue","popleft", "-", "x" }


def parseIntValues(rawValues):
    values = []
    for item in rawValues or []:
        try:
            values.append(int(item))
        except (ValueError, TypeError):
            continue
    return values

def error(message: str, status: int = 400):
    return jsonify({"error": message}), status



@simulatorBp.route("/build", methods = ["POST"])
def buildTreee():
    """Build a Binary Search Tree from a list of integer values."""
    data = request.get_json() or {}
    rawValues = data.get("values", [])

    # filter and parse integers
    values = []
    for item in rawValues:
        try:
            values.append(int(item))
        except(ValueError, TypeError):
            continue

    if not values:
        return jsonify({"error": "No valid numeric values provided"}), 400

    bst = BinarySearchTree.fromList(values)
    return jsonify({
        "tree": bst.toDict(),
        "count":bst.getNodeCount(),
        "values": values
    })


@simulatorBp.route("/random", methods = ["GET"])
def randomTree():
    """Generate a random balance tree for playground experimentation."""
    nodes = request.args.get("nodes", default=7, type= int)
    nodes = max(3, min(15, nodes)) 

    bst = generateTreeByCount(nodes)
    return jsonify({
        "tree": bst.toDict(),
        "count": bst.getNodeCount()
    })


@simulatorBp.route("/search", methods=["POST"])
def searchNode():
    """Search for a value in the tree and return the step-by-step path visited"""
    data = request.get_json() or {}
    values = data.get("values", [])
    target = data.get("target")

    if target is None:
        return jsonify({"error": "Target value is required"}), 400

    try:
        target = int(target)
    except (ValueError, TypeError):
        return jsonify({"error": "Target must be an integer"}), 400

    bst = BinarySearchTree.fromList(values)
    searchResult = bst.search(target)
    return jsonify(searchResult)

def treesTrace(data):
    rawValues = data.get("values")
    if rawValues:
        values = parseIntValues(rawValues)
        if not values:
            return error("Tree values must be integers (e.g. 50, 30, 70).")
        bst = BinarySearchTree.fromList(values)
    else: 
        bst = generateTreeByCount(7)

    operation = str(data.get("operations") or data.get("traversal") or data.get("mode") or "inorder").lower()
    if operation not in TREE_OPERATIONS:
        return error(f"Invalud tree operation '{operation}'. Chose from {sorted(TREE_OPERATIONS)}.")


    structure = bst.toDict()
    if operation in TREE_PYTHON_CODE:
        frames = generateTraversalTrace(bst.root, operation)
        code = TREE_PYTHON_CODE[operation]
    elif operation == "bfs":
        frames = generateLevelOrderTrace(bst.root)
        code = LEVEL_ORDER_PYTHON_CODE
    else:
        try:
            target = data.get("target")
        except(ValueError, TypeError):
            return error(f"A numeric target value is required for '{operation}'.")
        if operation == "search":
            frames = generateSearchTrace(bst.root, target)
            code = SEARCH_PYTHON_CODE
        else: 
            frames = generateInsertTrace(bst.root, target)
            code = INSER_PYTHON_CODE
            bst.insert(target)
            if frames:
                frames[-1]["structure"] = bst.toDict()
    return jsonify({
        "module":"trees",
        "mode": operation,
        "structure": structure,
        "frames": frames,
        "pythonCode": code,
    })


def linearTrace(data):
    mode = str(data.get("mode") or data.get("operation") or "stack").lower()
    if mode not in {"stack", "queue"}:
        return error("Invalid mode for linear. Must be stack or queue.")

    operations = data.get("operations")
    if operations is None and data.get("values"):
        addOp, remOp = ("push", "pop") if mode == "stack" else ("enqueue", "dequeue")
        operations = []
        for raw in data["values"]:
            token = str(raw).strip()
            if not token:
                continue
            if token.lower() in LINEAR_REMOVE_TOKENS:
                operations.append({"op": remOp, "val": token})
            else: 
                operations.append({"op": addOp, "val": token})
    elif operations is not None and not isinstance(operations, list):
        return error("'operations' must be a list of {op, val} objects.")

    traceResult = generateLinearTrace(mode=mode, operations=operations)
    return jsonify({
        "module": "linear",
        "mode": mode,
        "structure": {"mode": mode, "items": []},
        "frames": traceResult["frames"],
        "pythonCode": traceResult["pythonCode"],
    })


def graphsTrace(data):
    mode = str(data.get("mode") or data.get("operation") or "bfs").lower()
    if mode not in {"bfs", "dfs"}:
        return error("Invalid mode for graphs. Must be bfs or dfs.")

    seed = data.get("seed")
    try:
        seed = int(seed) if seed is not None else None
        stage = max(1, min(10, int(data.get("stage", 1))))
    except (ValueError, TypeError):
        return error("'seed' and 'stage' must be integers.")

    customEdges = data.get("edges")
    customNodes = data.get("nodes")

    if customNodes and customEdges:
        adjacency = {str(n): [] for n in customNodes}
        directed = bool(data.get("directed", False))
        for edge in customEdges:
            if isinstance(edge, (list, tuple)) and len(edge) >= 2:
                src, dst = str(edge[0]), str(edge[1])
            elif isinstance(edge, dict) and "source" in edge and "target" in edge:
                src, dst = str(edge["source"]), str(edge["target"])
            else:
                continue
            adjacency.setdefault(src, [])
            adjacency.setdefault(dst, [])
            if dst not in adjacency[src]:
                adjacency[src].append(dst)
            if not directed and src not in adjacency[dst]:
                adjacency[dst].append(src)
        graph = Graph(adjacency=adjacency, directed=directed)
    else:
        graph = buildSampleGraph(stage=stage, seed=seed)

    start = str(data.get("start") or next(iter(graph.adjacency), "A")).strip().upper()
    if start not in graph.adjacency:
        return error(f"Sytart node '{start}' is not in the graph. Choose one of {sorted(graph.adjacency)}.")

    traceResult = generateBfsTrace(graph, start=start) if mode == "bfs" else generateDfsTrace(graph, start=start)
    return jsonify({
        "module": "graphs",
        "mode": mode,
        "start": start,
        "structure": graph.toDict(),
        "frames": traceResult["frames"],
        "pythonCode": traceResult["pythonCode"],
    })

@simulatorBp.route("/<module>/trace", methods = ["POST"])
def moduleTrace(module: str):
    moduleKey = module.lower()
    if moduleKey not in VALID_MODULES:
        return error(f"Invalid module '{module}'. Must be one of {sorted(VALID_MODULES)}")

    data = request.get_json(silent=True) or {}
    if moduleKey == "trees":
        return treesTrace(data)
    if moduleKey == "linear":
        return linearTrace(data)
    return graphsTrace(data)
    