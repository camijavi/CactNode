from flask import Flask
from flask_cors import CORS

from api.gameApi import gameBp
from api.quizApi import quizBp
from api.simulatorApi import simulatorBp
from api.tutorials import tutorialsBp


def createApp():
    app = Flask(__name__)
    app.config["SECRET_KEY"] = "binary-tree-mastery-dev-key"

    CORS(app, resources={r"/api/*": {"origins": ["http://localhost:5173"]}})

    app.register_blueprint(tutorialsBp, urlPrefix="/api/tutorials")
    app.register_blueprint(simulatorBp, urlPrefix="/api/simulator")
    app.register_blueprint(quizBp, urlPrefix="/api/quiz")
    app.register_blueprint(gameBp, urlPrefix="/api/game")


    return app


app = createApp()

if __name__== "__main__":
    app.run(debug=True, port=5000)