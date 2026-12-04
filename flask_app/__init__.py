import os

from flask import Flask
from flask_bcrypt import Bcrypt

app = Flask(__name__)

app.config['UPLOAD_FOLDER'] = os.path.join(
    os.path.dirname(os.path.abspath(__file__)), 'static', 'uploads')

# Set SECRET_KEY in the server environment; never commit the real value.
app.secret_key = os.environ.get('SECRET_KEY', 'dev-only-insecure-key')

bcrypt = Bcrypt(app)
