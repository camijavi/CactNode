import random
from flask import Blueprint, jsonify, request
from services.difficultyEngine import generateCombinedChallenge
from services.graphs.traversals import generatePathfinderChallenge
from services.linear.stackQueue import generatePacketSorterChallenge

gameBp = Blueprint("game", __name__)
VALID_MODULES = {"trees", "linear", "graphs", "all"}

@gameBp.route("/<module>/round", methods = ["GET"])
def getRound(module:str):
    """Generate a randomized survival mode round for a module or mixed boss run ('all')"""
    moduleKey = module.lower()

    # CREATE A GLOBAL MESSAGE OR ERROR MESSAGE TO AVOID REPEATING CODE
    if moduleKey not in VALID_MODULES:
        return jsonify({"error":f"Invalid module '{module}'. Must be on of {sorted(VALID_MODULES)}."}), 400 

    stage = request.args.get("stage", default=1, type=int)
    stage = max(1, min(10, stage))

    chosenModule = random.choice(["trees", "linear", "graphs"]) if moduleKey == "all" else moduleKey

    if chosenModule =="trees":
        challenge = generateCombinedChallenge(stage=stage)
        challenge.setdefault("directive", f"Traverse the tree using {challenge.get('mode', 'inorder').upper()}!")
    elif chosenModule == "linear":
        mode = random.choice(["stack", "queue"])
        challenge = generatePacketSorterChallenge(mode=mode, stage=stage)
        challenge["directive"] = f"Sort all packets using {mode.upper()} ({'LIFO' if mode == 'stack' else 'FIFO'})!"
    else:
        mode = random.choice(["bfs","dfs"])
        challenge = generatePathfinderChallenge(mode=mode, stage=stage)
        challenge["directive"] = (
            f"Traverse the graph using {mode.upper()} starting from"
            f"{challenge.get('startNode', challenge.get('start', 'A'))}!"
        )

    challenge["module"] = chosenModule
    challenge.setdefault("timeLimit", max(12, 40 - stage * 3))
    return jsonify(challenge)
 


@gameBp.route("/calculate-score", methods = ["POST"])
def calculateScore():
    """Calculate points based on sateg cleared, remaining time and active combo streak."""

    data = request.get_json() or {}
    try:
        stage = max(1, int(data.get("stage", 1)))
        timeLeft = max(0, float(data.get("timeLeft", 0)))
        streak = max(0, int(data.get("streak", 0)))
    except(ValueError, TypeError):
        return jsonify({"error": "'stage', 'timeLeft' and 'streak' must be numbers."}), 400

    #Scoring formula
    basePoints = stage * 100
    timeBonus = int(timeLeft * 15)
    multiplier = min(3.0, 1.0 + (streak * 0.2))
    totalEarned = int((basePoints + timeBonus) * multiplier)

    return jsonify({
        "basePoints": basePoints,
        "timeBonus": timeBonus,
        "multiplier": round(multiplier, 2),
        "totalEarned": totalEarned
    })