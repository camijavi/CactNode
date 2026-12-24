from flask import Blueprint, jsonify, request
from services.difficultyEngine import generateQuizStage
from services.graphs.traversals import generatePathfinderChallenge
from services.linear.stackQueue import generatePacketSorterChallenge

quizBp = Blueprint("quiz", __name__)

VALID_MODULES = {"trees", "linear", "graphs"}
MODULE_MODES = {
    "trees": {"preorder","inorder","postorder"},
    "linear": {"stack","queue"},
    "graphs":{"bfs","dfs"},
}
DEFAULT_MODES = {
    "trees":"inorder",
    "linear": "stack",
    "graphs": "bfs",
}

@quizBp.route("/<module>/challenge", methods = ["GET"])
def getChallenge(module: str):
    """Fecth a stage challenge with generated tree and target sequence"""
    moduleKey = module.lower()
    
    # CREATE A GLOBAL MESSAGE OR ERROR MESSAGE TO AVOID REPEATING CODE
    if moduleKey not in VALID_MODULES:
        return jsonify({"error":f"Invalid module '{module}'. Must be on of {sorted(VALID_MODULES)}."}), 400

    mode = request.args.get("mode", default=DEFAULT_MODES[moduleKey].lower())
    if mode not in MODULE_MODES[moduleKey]:
        return jsonify({
            "error":f"Invalid mode '{mode}' for {moduleKey}. Choose from {sorted(MODULE_MODES[moduleKey])}."
        }), 400

    stage = request.args.get("stage", default=1, type=int)
    stage = max(1, min(10, stage))

    if moduleKey == "trees":
        challenge = generateQuizStage(mode=mode, stage=stage)
    elif moduleKey == "linear":
        challenge = generatePacketSorterChallenge(mode=mode, stage=stage)
    else:
        challenge = generatePathfinderChallenge(mode=mode, stage=stage)


    challenge["module"] = moduleKey
    challenge.setdefault("timeLimit", max(15, 45 - stage * 2))
    return jsonify(challenge)


@quizBp.route("/validate", methods=["POST"])
def validateSequence():
    """Validate a submitted sequence against expected traversal order."""

    data = request.get_json(silent=True) or {}
    expected = data.get("expected", [])
    userSequence = data.get("userSequence", [])

    isCorrect = (expected == userSequence)
    matchedCount = sum(1 for e, u in zip(expected, userSequence) if e == u)

    return jsonify({
        "isCorrect": isCorrect,
        "matchedCount": matchedCount,
        "totalExpected": len(expected)
    })