"""Render the Flask site to static files in build/ for GitHub Pages.

Usage: python freeze.py
"""
import os

from flask_frozen import Freezer

from app import app

app.config['FREEZER_DESTINATION'] = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build')
app.config['FREEZER_RELATIVE_URLS'] = True  # works on a project page or a custom domain
app.config['FREEZER_REMOVE_EXTRA_FILES'] = True

freezer = Freezer(app)

if __name__ == '__main__':
    freezer.freeze()
