"""Tutorials API blueprint scripted interactive tutorials per Data structure module."""

from flask import Blueprint, jsonify
from services.tutorials import getTutorials

tutorialsBp = Blueprint("tutorials", __name__)

VALID_MODULES = {"trees", "linear", "graphs"}

@tutorialsBp.route("/<module>", methods = ["GET"])
def getModuleTutorials(module: str):
    """Return scripted tutorials steps for the requested DS module."""
    moduleKey = module.lower()
    # CREATE A GLOBAL MESSAGE OR ERROR MESSAGE TO AVOID REPEATING CODE
    if moduleKey not in VALID_MODULES:
        return jsonify({"error":f"Invalid module '{module}'. Must be on of {sorted(VALID_MODULES)}."}), 400

    steps = getTutorials(moduleKey)
    return jsonify({"module": moduleKey, "steps": steps})