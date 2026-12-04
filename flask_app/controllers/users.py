from flask_app import app, bcrypt  # noqa: F401
from flask import render_template, redirect, request, session, flash  # noqa: F401

from flask_app.models import register, comment, like  # noqa: F401


@app.route('/')
def index():
    return render_template('index.html')
