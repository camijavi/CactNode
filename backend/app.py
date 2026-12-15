from flask import Flask
from flask_cors import CORS

from api.gameApi import gameBp
from api.quizApi import quizBp
from api.simulatorApi import simulatorBp
from api.tutorials import tutorialsBp


def createApp():
    app = Flask(__name__)
    app.config