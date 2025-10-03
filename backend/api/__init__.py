from flask import Flask
from flask_cors import CORS
import os

def create_app():
    app= Flask(__name__)
    app.secret_key = os.environ.get("SECRET_KEY", "hexagon343")
    CORS(app, origins=["https://ephemeral-wisp-0b9b29.netlify.app"])
    
    from .views import main
    app.register_blueprint(main)
    return app




