from typing import Optional, Set, Tuple

from flask import Response, jsonify


def validateModule(module: str, validModules: Set[str]) -> Optional[Tuple[Response, int]]:
    """Return a 400 response when the module is not in the allowed set."""
    if module.lower() not in validModules:
        return jsonify({
            "error": f"Invalid module '{module}'. Must be one of {sorted(validModules)}."
        }), 400
    return None