from flask import Blueprint, jsonify, request
from backend.services.trees.binaryTree import BinarySearchTree
from backend.services.trees.traversals import generateTraversalTrace
from backend.services.difficultyEngine import generateTreeByCount
from backend.services.linear.stackQueue import generatePacketSorterChallenge, generateLinearTrace
from backend.services.graphs.graph import Graph, buildSampleGraph
from backend.services.graphs.traversals import generatePathfinderChallenge, generateBfsTrace, generateDfsTrace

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

@simulatorBp.route("/<module>/trace", methods = ["POST"])
def moduleTrace(module: str):
    """generate step-by-step trace frames and python source code for any data structure module."""
    moduleKey = module.lower()
    if moduleKey not in VALID_MODULES:
        return jsonify({"error":f"Invalid module '{module}'. Must be one of {sorted(VALID_MODULES)}."}), 400

    data = request.get_json() or {}

    if moduleKey == "trees": 
        values = data.get("values")
        if not values:
            bst = generateTreeByCount(7)
        else:
            bst = BinarySearchTree.fromList(values)

        traversal = str(data.get("traversal") or data.get("mode") or "inorder").lower()
        if traversal not in TREE_PYTHON_CODE:
            return jsonify({"error":"Invalid traversal. Must be preorder, inorder, or postorder."}), 400

        frames = generateTraversalTrace(bst.root, traversal)
        return jsonify({
        "module": "trees",
        "mode": traversal,
        "structure": bst.toDict(),
        "frames": frames,
        "pythonCode": TREE_PYTHON_CODE[traversal],
        })
    
    if moduleKey == "linear":
        mode = str(data.get("mode", "stack")).lower()
        if mode not in {"stack", "queue"}:
                return jsonify({"error": "Invalid mode for linear. Must be stack or queue."}), 400
        
        operations = data.get("operations")
        traceResults = generateLinearTrace(mode=mode, operations=operations)
        return jsonify({
            "module": "linear",
            "mode": mode,
            "structure": traceResults.get("initialStucture", {"items":[]}),
            "frames": traceResults["frames"],
            "pythonCode": traceResults["pythonCode"]
        })

    # GRAPHS
    mode = str(data.get("mode", "bfs")).lower()
    if mode not in {"bfs", "dfs"}:
        return jsonify({"error": "Invalid mode for graphs. Must be bfs or dfs."}), 400

    seed = data.get("seed")
    stage = int(data.get("stage", 1))
    customEdges = data.get("edges")
    customNodes = data.get("nodes")

    if customNodes and customEdges:
        graph = Graph(directed=bool(data.get("directed", False)))
        for n in customNodes:
            graph.addNode(str(n))
        for edge in customEdges:
            if isinstance(edge, (list, tuple)) and len(edge) >= 2:
                graph.addEdge(str(edge[0])), str(edge[1])
            elif isinstance(edge, dict) and "source" in edge and "target" in edge:
                graph.addEdge(str(edge["source"])), str(edge["target"])
    else:
        graph = buildSampleGraph(stage=stage, seed=seed)

    start = str(data.get("start", "A"))
    traceResult = generateBfsTrace(graph, start=start) if mode == "bfs" else generateDfsTrace(graph, start=start)

    return jsonify({
        "module": "graphs",
        "mode": mode,
        "structure": graph.toDict(),
        "frames": traceResult["frames"],
        "pythonCode": traceResult["pythonCode"],
    })