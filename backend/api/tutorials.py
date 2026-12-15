"""Tutorials API blueprint scripted interactive tutorials per Data structure module."""

from flask import Blueprint, jsonify
from constants import validateModule
from services.tutorials import getTutorials

tutorialsBp = Blueprint("tutorials", __name__)

VALID_MODULES = {"trees", "linear", "graphs"}

@tutorialsBp.route("/<module>", methods = ["GET"])
def getModuleTutorials(module: str):
    """Return scripted tutorials steps for the requested DS module."""
    moduleKey = module.lower()
    error = validateModule(module, VALID_MODULES)
    if error:
        return error

    steps = getTutorials(moduleKey)
    return jsonify({"module": moduleKey, "steps": steps})