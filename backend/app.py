import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))


from flask import Flask, jsonify
from flask_cors import CORS

from api.gameApi import gameBp
from api.quizApi import quizBp
from api.simulatorApi import simulatorBp
from api.tutorials import tutorialsBp

DEV_ORIGINS = [r"http://localhost:\d+", r"http://127\0.\.0\.1\d+"] 

def createApp():
    app = Flask(__name__)
    app.config["SECRET_KEY"] = "binary-tree-mastery-dev-key"

    CORS(app, resources={r"/api/*": {"origins": DEV_ORIGINS}})

    app.register_blueprint(tutorialsBp, urlPrefix="/api/tutorials")
    app.register_blueprint(simulatorBp, urlPrefix="/api/simulator")
    app.register_blueprint(quizBp, urlPrefix="/api/quiz")
    app.register_blueprint(gameBp, urlPrefix="/api/game")

    @app.get("/api/health")
    def health():
        return jsonify({"status":"ok"})

    @app.errorhandler(404)
    def notFound(_err):
        return jsonify({"error":"Endpoint not found"}), 404

    @app.errorhandler(405)
    def methodNotAllowed(_err):
        return jsonify({"error":"Method not allowed"}), 405

    @app.errorhandler(505)
    def internalError(_err):
        return jsonify({"error":"Internal server error."}), 500
    return app


app = createApp()

if __name__== "__main__":
    app.run(debug=True, port=5000)