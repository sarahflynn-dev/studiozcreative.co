from flask_app import app
from flask_app.controllers import users, comments, likes  # noqa: F401  (registers routes)

if __name__ == "__main__":
    app.run(debug=True)
